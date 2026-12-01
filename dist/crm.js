/* Lille CRM-demo med lokal browserlagring. Brug ikke til rigtige kundeoplysninger. */
(() => {
  "use strict";

  const STORAGE_KEY = "havero-crm-demo-v1";
  const statuses = ["Afventer", "Planlagt", "Afsluttet", "Faktureret", "Annulleret"];
  const complaintStatuses = ["Ny", "Under behandling", "Afventer kunde", "Løsning tilbudt", "Lukket"];
  const complaintPriorities = ["Lav", "Normal", "Høj"];
  const currency = new Intl.NumberFormat("da-DK", { style: "currency", currency: "DKK", maximumFractionDigits: 0 });
  const dateFormat = new Intl.DateTimeFormat("da-DK", { day: "numeric", month: "short", year: "numeric" });
  let database;
  let editing = null;
  let noticeTimer;
  const byId = (id) => document.getElementById(id);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const money = (value) => currency.format(value);
  const dateText = (value) => dateFormat.format(new Date(`${value}T12:00:00`));
  const dateTimeText = (value) => new Date(value).toLocaleString("da-DK", { dateStyle: "medium", timeStyle: "short" });

  function assertDatabase(value) {
    if (!value || value.version !== 1 || !Array.isArray(value.customers) || !Array.isArray(value.catalog) || !Array.isArray(value.orders)) {
      throw new Error("Backupfilen har ikke den forventede HaveRo CRM-datastruktur.");
    }
    const uniqueIds = (rows, label) => {
      const ids = new Set();
      for (const row of rows) {
        if (!row || typeof row.id !== "string" || !row.id || ids.has(row.id)) throw new Error(`${label} indeholder et manglende eller gentaget id.`);
        ids.add(row.id);
      }
      return ids;
    };
    const customerIds = uniqueIds(value.customers, "Kundedata");
    const itemIds = uniqueIds(value.catalog, "Kataloget");
    uniqueIds(value.orders, "Ordrer");
    uniqueIds(value.complaints, "Reklamationer");
    for (const customer of value.customers) {
      if (typeof customer.name !== "string" || !customer.name.trim() || typeof customer.email !== "string") throw new Error("En kunde mangler navn eller e-mail.");
    }
    for (const item of value.catalog) {
      if (typeof item.name !== "string" || !item.name.trim() || !Number.isFinite(item.price) || item.price < 0) throw new Error("Et katalogprodukt mangler navn eller har en ugyldig pris.");
    }
    for (const order of value.orders) {
      if (!customerIds.has(order.customerId) || !itemIds.has(order.itemId)) throw new Error("En ordre henviser til en kunde eller vare, som ikke findes.");
      if (!Number.isFinite(order.quantity) || order.quantity <= 0 || !Number.isFinite(order.unitPrice) || order.unitPrice < 0) throw new Error("En ordre har et ugyldigt antal eller en ugyldig pris.");
      if (!statuses.includes(order.status)) throw new Error("En ordre har en ukendt status.");
    }
    for (const complaint of value.complaints) {
      if (!customerIds.has(complaint.customerId)) throw new Error("En reklamation henviser til en kunde, som ikke findes.");
      if (complaint.orderId && !value.orders.some((order) => order.id === complaint.orderId && order.customerId === complaint.customerId)) throw new Error("En reklamation henviser til en ordre, som ikke tilhører kunden.");
      if (typeof complaint.subject !== "string" || !complaint.subject.trim() || typeof complaint.description !== "string") throw new Error("En reklamation mangler emne eller beskrivelse.");
      if (!complaintStatuses.includes(complaint.status) || !complaintPriorities.includes(complaint.priority)) throw new Error("En reklamation har ukendt status eller prioritet.");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(complaint.receivedDate) || Number.isNaN(Date.parse(`${complaint.receivedDate}T12:00:00`))) throw new Error("En reklamation har en ugyldig modtagelsesdato.");
      for (const fieldName of ["customerDialogue", "companyDialogue"]) {
        if (!Array.isArray(complaint[fieldName]) || complaint[fieldName].some((entry) => !entry || typeof entry.author !== "string" || typeof entry.text !== "string" || !entry.text.trim() || Number.isNaN(Date.parse(entry.date)))) {
          throw new Error("En reklamation indeholder en ugyldig dialogpost.");
        }
      }
    }
    return value;
  }

  function migrateDatabase(value) {
    if (!value || !Array.isArray(value.customers) || !Array.isArray(value.orders) || Array.isArray(value.complaints)) return value;
    const customerIds = new Set(value.customers.map((customer) => customer.id));
    const orderIds = new Set(value.orders.map((order) => order.id));
    const complaints = window.HAVERO_CRM_SEED.complaints
      .filter((complaint) => customerIds.has(complaint.customerId))
      .map((complaint) => ({ ...complaint, orderId: orderIds.has(complaint.orderId) ? complaint.orderId : "" }));
    return { ...value, complaints };
  }

  function showError(error) {
    const box = byId("fatal");
    box.textContent = `CRM kunne ikke gemme eller indlæse data: ${error.message}`;
    box.hidden = false;
  }

  function showNotice(message) {
    const box = byId("notice");
    box.textContent = message;
    box.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { box.hidden = true; }, 4500);
  }

  function save(next, message) {
    try {
      assertDatabase(next);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      database = next;
      byId("fatal").hidden = true;
      render();
      if (message) showNotice(message);
      return true;
    } catch (error) {
      showError(error);
      return false;
    }
  }

  function init() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        database = assertDatabase(migrateDatabase(parsed));
        if (!Array.isArray(parsed.complaints)) localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
        byId("storage-status").textContent = "Gemt i denne browser";
      } else {
        database = assertDatabase(window.HAVERO_CRM_SEED);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
        byId("storage-status").textContent = "Demo klar · gemmes i denne browser";
      }
      bind();
      render();
    } catch (error) {
      showError(error);
      document.querySelectorAll(".tab,.button").forEach((button) => { button.disabled = true; });
    }
  }

  function customerOrders(customerId) {
    return database.orders.filter((order) => order.customerId === customerId);
  }

  function renderMetrics() {
    const active = database.customers.filter((customer) => customer.active).length;
    const open = database.orders.filter((order) => ["Afventer", "Planlagt"].includes(order.status)).length;
    const sales = database.orders.filter((order) => ["Afsluttet", "Faktureret"].includes(order.status)).reduce((sum, order) => sum + order.quantity * order.unitPrice, 0);
    byId("metric-customers").textContent = String(active);
    byId("metric-orders").textContent = String(database.orders.length);
    byId("metric-open").textContent = String(open);
    byId("metric-sales").textContent = money(sales);
    byId("tab-customers").textContent = String(database.customers.length);
    byId("tab-orders").textContent = String(database.orders.length);
    byId("tab-complaints").textContent = String(database.complaints.length);
  }

  function renderCustomers() {
    const query = byId("customer-search").value.trim().toLocaleLowerCase("da");
    const type = byId("customer-type").value;
    const rows = database.customers.filter((customer) => {
      const match = [customer.id, customer.name, customer.email, customer.phone, customer.city].join(" ").toLocaleLowerCase("da").includes(query);
      return match && (!type || customer.type === type);
    });
    byId("customer-rows").innerHTML = rows.map((customer) => `
      <tr>
        <td><strong>${esc(customer.name)}</strong><small>${esc(customer.id)} · ${esc(customer.type)}${customer.active ? "" : " · Arkiveret"}</small></td>
        <td>${esc(customer.email)}<small>${esc(customer.phone)}</small></td>
        <td>${esc(customer.city)}<small>${esc(customer.garden)}</small></td>
        <td>${customerOrders(customer.id).length}</td>
        <td><button class="row-action" type="button" data-action="edit-customer" data-id="${esc(customer.id)}">Redigér</button></td>
      </tr>`).join("");
    byId("customer-count").textContent = `Viser ${rows.length} af ${database.customers.length} kunder · testdata er fiktive`;
  }

  function renderOrders() {
    const query = byId("order-search").value.trim().toLocaleLowerCase("da");
    const status = byId("order-status").value;
    const rows = [...database.orders].sort((a, b) => b.date.localeCompare(a.date)).filter((order) => {
      const customer = database.customers.find((entry) => entry.id === order.customerId);
      return (!status || order.status === status) && [order.id, customer?.name, order.itemName].join(" ").toLocaleLowerCase("da").includes(query);
    });
    byId("order-rows").innerHTML = rows.map((order) => {
      const customer = database.customers.find((entry) => entry.id === order.customerId);
      return `<tr>
        <td><strong>${esc(order.id)}</strong><small>${esc(order.quantity)} ${esc(order.unit)}</small></td>
        <td>${esc(customer?.name || "Ukendt kunde")}</td>
        <td>${esc(order.itemName)}<small>${money(order.unitPrice)} pr. ${esc(order.unit)}</small></td>
        <td>${dateText(order.date)}</td>
        <td><span class="status" data-status="${esc(order.status)}">${esc(order.status)}</span></td>
        <td><strong>${money(order.quantity * order.unitPrice)}</strong></td>
        <td><button class="row-action" type="button" data-action="edit-order" data-id="${esc(order.id)}">Redigér</button></td>
      </tr>`;
    }).join("");
    byId("order-count").textContent = `Viser ${rows.length} af ${database.orders.length} ordrer`;
  }

  function renderComplaints() {
    const query = byId("complaint-search").value.trim().toLocaleLowerCase("da");
    const status = byId("complaint-status").value;
    const rows = [...database.complaints].sort((a, b) => b.receivedDate.localeCompare(a.receivedDate)).filter((complaint) => {
      const customer = database.customers.find((entry) => entry.id === complaint.customerId);
      return (!status || complaint.status === status) && [complaint.id, complaint.subject, customer?.name].join(" ").toLocaleLowerCase("da").includes(query);
    });
    byId("complaint-rows").innerHTML = rows.map((complaint) => {
      const customer = database.customers.find((entry) => entry.id === complaint.customerId);
      const order = database.orders.find((entry) => entry.id === complaint.orderId);
      return `<tr>
        <td><strong>${esc(complaint.id)}</strong><small>${esc(complaint.subject)}</small></td>
        <td>${esc(customer?.name || "Ukendt kunde")}</td>
        <td>${order ? `${esc(order.id)}<small>${esc(order.itemName)}</small>` : "—"}</td>
        <td>${dateText(complaint.receivedDate)}</td>
        <td><span class="status" data-status="${esc(complaint.status)}">${esc(complaint.status)}</span></td>
        <td>${esc(complaint.priority)}</td>
        <td><button class="row-action" type="button" data-action="edit-complaint" data-id="${esc(complaint.id)}">Håndtér dialog</button></td>
      </tr>`;
    }).join("");
    byId("complaint-count").textContent = `Viser ${rows.length} af ${database.complaints.length} reklamationer`;
  }

  function renderCatalog() {
    byId("catalog-items").innerHTML = database.catalog.map((item) => `
      <article class="catalog-card ${item.active ? "" : "inactive"}">
        <span class="tag">${esc(item.type)} · ${esc(item.category)}${item.active ? "" : " · Arkiveret"}</span>
        <h3>${esc(item.name)}</h3>
        <p>${esc(item.description)}</p>
        <strong class="price">${money(item.price)}</strong><span class="muted"> / ${esc(item.unit)} · inkl. moms</span>
        <div><button class="row-action" type="button" data-action="edit-item" data-id="${esc(item.id)}">Redigér</button></div>
      </article>`).join("");
  }

  function render() {
    renderMetrics();
    renderCustomers();
    renderOrders();
    renderComplaints();
    renderCatalog();
  }

  function activateTab(tab) {
    document.querySelectorAll(".tab").forEach((button) => {
      const selected = button.dataset.tab === tab;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll(".panel").forEach((panel) => { panel.hidden = panel.id !== `panel-${tab}`; });
  }

  function field(label, name, value = "", options = {}) {
    const id = `field-${name}`;
    const required = options.required ? " required" : "";
    const wide = options.wide ? " wide" : "";
    let control;
    if (options.choices) {
      control = `<select id="${id}" name="${name}"${required}>${options.choices.map(([choice, text]) => `<option value="${esc(choice)}"${String(value) === String(choice) ? " selected" : ""}>${esc(text)}</option>`).join("")}</select>`;
    } else if (options.checkbox) {
      return `<label class="check-field wide"><input id="${id}" name="${name}" type="checkbox"${value ? " checked" : ""}> ${esc(label)}</label>`;
    } else if (options.textarea) {
      control = `<textarea id="${id}" name="${name}"${required} placeholder="${esc(options.placeholder || "")}">${esc(value)}</textarea>`;
    } else {
      control = `<input id="${id}" name="${name}" type="${options.type || "text"}" value="${esc(value)}"${options.min !== undefined ? ` min="${options.min}"` : ""}${options.step ? ` step="${options.step}"` : ""}${required} placeholder="${esc(options.placeholder || "")}">`;
    }
    return `<label class="${wide}">${esc(label)}${control}</label>`;
  }

  function dialoguePanel(title, description, entries, fieldName, label, isInternal = false) {
    const history = entries.length
      ? entries.map((entry) => `<article class="dialogue-message">
          <strong>${esc(entry.author)}</strong><time datetime="${esc(entry.date)}">${esc(dateTimeText(entry.date))}</time><p>${esc(entry.text)}</p>
        </article>`).join("")
      : `<p class="empty-dialogue">Der er endnu ingen beskeder.</p>`;
    return `<section class="dialogue-card${isInternal ? " internal" : ""}" aria-label="${esc(title)}">
      <h3>${esc(title)}</h3><p>${esc(description)}</p>
      <div class="dialogue-history">${history}</div>
      ${field(label, fieldName, "", { textarea: true, wide: true, placeholder: "Skriv her…" })}
    </section>`;
  }

  function updateComplaintOrderChoices() {
    const customerId = byId("field-customerId")?.value;
    const select = byId("field-orderId");
    if (!select) return;
    const previous = select.value;
    const orders = database.orders.filter((order) => order.customerId === customerId);
    select.innerHTML = `<option value="">Ingen tilknyttet ordre</option>${orders.map((order) => `<option value="${esc(order.id)}">${esc(order.id)} — ${esc(order.itemName)}</option>`).join("")}`;
    select.value = orders.some((order) => order.id === previous) ? previous : "";
  }

  function openEditor(kind, record) {
    editing = { kind, id: record?.id || null };
    const formFields = byId("form-fields");
    let title;
    if (kind === "customer") {
      title = record ? "Redigér kunde" : "Opret kunde";
      formFields.innerHTML = field("Navn", "name", record?.name, { required: true }) +
        field("Kundetype", "type", record?.type || "Privat", { choices: [["Privat", "Privat"], ["Erhverv", "Erhverv"]] }) +
        field("E-mail", "email", record?.email, { type: "email", required: true }) +
        field("Telefon", "phone", record?.phone, { required: true }) +
        field("Adresse", "address", record?.address, { required: true }) +
        field("Postnummer", "postalCode", record?.postalCode, { required: true }) +
        field("By", "city", record?.city, { required: true }) +
        field("Havetype", "garden", record?.garden || "Have", { choices: [["Have", "Have"], ["Kolonihave", "Kolonihave"], ["Tagterrasse", "Tagterrasse"]] }) +
        field("Kilde", "source", record?.source || "Hjemmeside", { choices: [["Hjemmeside", "Hjemmeside"], ["Anbefaling", "Anbefaling"], ["Telefon", "Telefon"], ["Lokal annonce", "Lokal annonce"]] }) +
        field("Noter", "notes", record?.notes, { textarea: true, wide: true }) +
        field("Aktiv kunde", "active", record ? record.active : true, { checkbox: true });
    } else if (kind === "item") {
      title = record ? "Redigér katalog" : "Opret katalogvare";
      formFields.innerHTML = field("Navn", "name", record?.name, { required: true }) +
        field("Type", "type", record?.type || "Ydelse", { choices: [["Ydelse", "Ydelse"], ["Produkt", "Produkt"]] }) +
        field("Kategori", "category", record?.category || "Muldvarpe", { choices: [["Muldvarpe", "Muldvarpe"], ["Dræbersnegle", "Dræbersnegle"], ["Forebyggelse", "Forebyggelse"], ["Bortskaffelse", "Bortskaffelse"], ["Abonnement", "Abonnement"], ["Andet", "Andet"]] }) +
        field("Enhed", "unit", record?.unit || "opgave", { required: true }) +
        field("Pris inkl. moms (kr.)", "price", record?.price ?? 0, { type: "number", min: 0, step: "0.01", required: true }) +
        field("Moms (%)", "vat", record?.vat ?? 25, { type: "number", min: 0, step: "0.01", required: true }) +
        field("Beskrivelse", "description", record?.description, { textarea: true, wide: true }) +
        field("Aktiv i katalog", "active", record ? record.active : true, { checkbox: true });
    } else if (kind === "complaint") {
      title = record ? `Håndtér ${record.id}` : "Opret reklamation";
      const customerChoices = database.customers
        .filter((customer) => customer.active || customer.id === record?.customerId)
        .map((customer) => [customer.id, `${customer.name} (${customer.id})`]);
      const selectedCustomerId = record?.customerId || customerChoices[0]?.[0];
      const orders = database.orders.filter((order) => order.customerId === selectedCustomerId);
      const orderChoices = [["", "Ingen tilknyttet ordre"], ...orders.map((order) => [order.id, `${order.id} — ${order.itemName}`])];
      const categories = ["Udført arbejde", "Produkt", "Skade på have", "Fakturering", "Aftale og tidsplan", "Kommunikation", "Andet"];
      formFields.innerHTML = field("Kunde", "customerId", selectedCustomerId, { choices: customerChoices, required: true }) +
        field("Tilknyttet ordre", "orderId", record?.orderId || "", { choices: orderChoices }) +
        field("Emne", "subject", record?.subject, { required: true }) +
        field("Kategori", "category", record?.category || categories[0], { choices: categories.map((category) => [category, category]) }) +
        field("Modtaget dato", "receivedDate", record?.receivedDate || new Date().toISOString().slice(0, 10), { type: "date", required: true }) +
        field("Prioritet", "priority", record?.priority || "Normal", { choices: complaintPriorities.map((priority) => [priority, priority]) }) +
        field("Status", "status", record?.status || "Ny", { choices: complaintStatuses.map((status) => [status, status]) }) +
        field("Kundens oprindelige beskrivelse", "description", record?.description, { textarea: true, wide: true, required: true }) +
        dialoguePanel("Dialog med kunden", "Kundetekst: beskeder her er beregnet til at kunne deles med kunden.", record?.customerDialogue || [], "customerReply", "Skriv et svar til kunden") +
        dialoguePanel("Virksomhedsnoter", "Adskilt fra kundeteksten, men ikke adgangsbeskyttet i denne demo.", record?.companyDialogue || [], "companyNote", "Tilføj en intern note", true);
      byId("field-customerId").addEventListener("change", updateComplaintOrderChoices);
    } else {
      title = record ? "Redigér ordre" : "Opret ordre";
      const customers = database.customers.map((customer) => [customer.id, `${customer.name} (${customer.id})`]);
      const items = database.catalog.filter((item) => item.active || item.id === record?.itemId).map((item) => [item.id, `${item.name} — ${money(item.price)} / ${item.unit}`]);
      const customerChoices = record ? customers : customers.filter(([id]) => database.customers.find((customer) => customer.id === id)?.active);
      formFields.innerHTML = field("Kunde", "customerId", record?.customerId || customerChoices[0]?.[0], { choices: customerChoices, required: true }) +
        field("Produkt / ydelse", "itemId", record?.itemId || items[0]?.[0], { choices: items, required: true }) +
        field("Antal", "quantity", record?.quantity ?? 1, { type: "number", min: 0.01, step: "0.01", required: true }) +
        field("Ordredato", "date", record?.date || new Date().toISOString().slice(0, 10), { type: "date", required: true }) +
        field("Status", "status", record?.status || "Afventer", { choices: statuses.map((status) => [status, status]) }) +
        field("Noter", "notes", record?.notes, { textarea: true, wide: true }) +
        `<p class="form-hint wide" id="order-estimate" aria-live="polite"></p>`;
      formFields.querySelectorAll("#field-itemId,#field-quantity").forEach((input) => input.addEventListener("input", updateOrderEstimate));
      updateOrderEstimate();
    }
    byId("editor-title").textContent = title;
    byId("editor").showModal();
    formFields.querySelector("input:not([type=checkbox]),select,textarea")?.focus();
  }

  function updateOrderEstimate() {
    const item = database.catalog.find((entry) => entry.id === byId("field-itemId")?.value);
    const quantity = Number(byId("field-quantity")?.value || 0);
    const hint = byId("order-estimate");
    if (item && hint) hint.textContent = `Ordretotal: ${money(item.price * quantity)} inkl. moms. Prisen gemmes som et øjebliksbillede på ordren.`;
  }

  function nextId(prefix, rows) {
    let max = 0;
    for (const row of rows) {
      const match = row.id.match(/(\d+)$/);
      if (match) max = Math.max(max, Number(match[1]));
    }
    return `${prefix}-${String(max + 1).padStart(3, "0")}`;
  }

  function submitEditor(event) {
    event.preventDefault();
    if (!editing) return;
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const kind = editing.kind;
    if (kind === "customer") {
      const old = database.customers.find((entry) => entry.id === editing.id);
      const customer = {
        ...(old || {}),
        id: old?.id || nextId("kunde", database.customers),
        name: data.name.trim(),
        type: data.type,
        email: data.email.trim(),
        phone: data.phone.trim(),
        address: data.address.trim(),
        postalCode: data.postalCode.trim(),
        city: data.city.trim(),
        garden: data.garden,
        source: data.source,
        notes: data.notes.trim(),
        active: byId("field-active").checked
      };
      save({ ...database, customers: old ? database.customers.map((entry) => entry.id === old.id ? customer : entry) : [...database.customers, customer] }, old ? "Kundeoplysninger er gemt." : "Kunden er oprettet.");
    } else if (kind === "item") {
      const old = database.catalog.find((entry) => entry.id === editing.id);
      const item = {
        ...(old || {}),
        id: old?.id || nextId("vare", database.catalog),
        name: data.name.trim(),
        type: data.type,
        category: data.category,
        unit: data.unit.trim(),
        price: Number(data.price),
        vat: Number(data.vat),
        description: data.description.trim(),
        active: byId("field-active").checked
      };
      if (!Number.isFinite(item.price) || item.price < 0 || !Number.isFinite(item.vat) || item.vat < 0) {
        showError(new Error("Indtast en gyldig pris og momssats."));
        return;
      }
      save({ ...database, catalog: old ? database.catalog.map((entry) => entry.id === old.id ? item : entry) : [...database.catalog, item] }, old ? "Kataloget er opdateret." : "Produktet eller ydelsen er oprettet.");
    } else if (kind === "complaint") {
      const old = database.complaints.find((entry) => entry.id === editing.id);
      const customer = database.customers.find((entry) => entry.id === data.customerId);
      const order = database.orders.find((entry) => entry.id === data.orderId);
      if (!customer || (data.orderId && (!order || order.customerId !== customer.id))) {
        showError(new Error("Vælg en eksisterende kunde og en ordre, der tilhører kunden."));
        return;
      }
      const created = new Date().toISOString();
      const complaint = {
        ...(old || {}),
        id: old?.id || nextId("rekl", database.complaints),
        customerId: customer.id,
        orderId: data.orderId || "",
        subject: data.subject.trim(),
        category: data.category,
        receivedDate: data.receivedDate,
        status: data.status,
        priority: data.priority,
        description: data.description.trim(),
        customerDialogue: [
          ...(old?.customerDialogue || [{ date: created, author: customer.name, text: data.description.trim() }]),
          ...(data.customerReply.trim() ? [{ date: created, author: "HaveRo", text: data.customerReply.trim() }] : [])
        ],
        companyDialogue: [
          ...(old?.companyDialogue || []),
          ...(data.companyNote.trim() ? [{ date: created, author: "HaveRo", text: data.companyNote.trim() }] : [])
        ]
      };
      if (!complaint.subject || !complaint.description) {
        showError(new Error("Udfyld emne og beskrivelse af reklamationen."));
        return;
      }
      if (!save({ ...database, complaints: old ? database.complaints.map((entry) => entry.id === old.id ? complaint : entry) : [...database.complaints, complaint] }, old ? "Reklamationen er opdateret." : "Reklamationen er oprettet.")) return;
      byId("editor").close();
      editing = null;
      return;
    } else {
      const old = database.orders.find((entry) => entry.id === editing.id);
      const item = database.catalog.find((entry) => entry.id === data.itemId);
      const order = {
        ...(old || {}),
        id: old?.id || nextId("ordre", database.orders),
        customerId: data.customerId,
        itemId: item.id,
        itemName: item.name,
        unit: item.unit,
        unitPrice: old && old.itemId === item.id ? old.unitPrice : item.price,
        quantity: Number(data.quantity),
        date: data.date,
        status: data.status,
        notes: data.notes.trim()
      };
      if (!Number.isFinite(order.quantity) || order.quantity <= 0) {
        showError(new Error("Antal skal være større end nul."));
        return;
      }
      save({ ...database, orders: old ? database.orders.map((entry) => entry.id === old.id ? order : entry) : [...database.orders, order] }, old ? "Ordren er opdateret." : "Ordren er oprettet.");
    }
    byId("editor").close();
    editing = null;
  }

  function exportData() {
    try {
      const blob = new Blob([JSON.stringify(database, null, 2)], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `havero-crm-backup-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      showNotice("Backupfilen er downloadet.");
    } catch (error) {
      showError(error);
    }
  }

  async function importData(file) {
    try {
      if (!file) return;
      const imported = assertDatabase(migrateDatabase(JSON.parse(await file.text())));
      if (!confirm(`Importér ${imported.customers.length} kunder, ${imported.catalog.length} katalogvarer, ${imported.orders.length} ordrer og ${imported.complaints.length} reklamationer? Den nuværende browserdatabase erstattes.`)) return;
      save(imported, "Backup er importeret i denne browser.");
    } catch (error) {
      showError(error);
    } finally {
      byId("import-data").value = "";
    }
  }

  function bind() {
    document.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-tab]");
      if (tab) activateTab(tab.dataset.tab);
      const action = event.target.closest("[data-action]");
      if (!action) return;
      const id = action.dataset.id;
      if (action.dataset.action === "new-customer") openEditor("customer");
      if (action.dataset.action === "new-order") {
        if (database.customers.some((customer) => customer.active) && database.catalog.some((item) => item.active)) openEditor("order");
        else showError(new Error("Opret mindst én aktiv kunde og én aktiv katalogvare før en ordre."));
      }
      if (action.dataset.action === "new-item") openEditor("item");
      if (action.dataset.action === "new-complaint") openEditor("complaint");
      if (action.dataset.action === "edit-customer") openEditor("customer", database.customers.find((entry) => entry.id === id));
      if (action.dataset.action === "edit-item") openEditor("item", database.catalog.find((entry) => entry.id === id));
      if (action.dataset.action === "edit-order") openEditor("order", database.orders.find((entry) => entry.id === id));
      if (action.dataset.action === "edit-complaint") openEditor("complaint", database.complaints.find((entry) => entry.id === id));
      if (action.dataset.action === "close-dialog") byId("editor").close();
    });
    byId("editor-form").addEventListener("submit", submitEditor);
    byId("customer-search").addEventListener("input", renderCustomers);
    byId("customer-type").addEventListener("change", renderCustomers);
    byId("order-search").addEventListener("input", renderOrders);
    byId("order-status").addEventListener("change", renderOrders);
    byId("complaint-search").addEventListener("input", renderComplaints);
    byId("complaint-status").addEventListener("change", renderComplaints);
    byId("export-data").addEventListener("click", exportData);
    byId("import-data").addEventListener("change", (event) => importData(event.target.files[0]));
    byId("reset-data").addEventListener("click", () => {
      if (!confirm("Nulstil alle ændringer i denne browser til de oprindelige fiktive demo-data? Denne handling kan ikke fortrydes.")) return;
      try {
        localStorage.removeItem(STORAGE_KEY);
        database = assertDatabase(window.HAVERO_CRM_SEED);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
        render();
        byId("fatal").hidden = true;
        showNotice("Demoen er nulstillet til startdata.");
      } catch (error) {
        showError(error);
      }
    });
  }

  init();
})();
