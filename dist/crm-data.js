/* Fiktiv startdatabase. Dataene er eksempeldata, ikke rigtige kunder eller tilbud. */
(() => {
  const catalog = [
    { id: "yd-tilsyn", name: "Have- og skadedyrstilsyn", category: "Muldvarpe", type: "Ydelse", unit: "besøg", price: 750, vat: 25, active: true, description: "Besigtigelse, vurdering og forslag til næste skridt." },
    { id: "yd-arbejde", name: "Arbejdstid, pr. person", category: "Muldvarpe", type: "Ydelse", unit: "time", price: 1250, vat: 25, active: true, description: "Mindst 4 timer pr. opgave; aftal omfang før booking." },
    { id: "yd-fælde", name: "Opsætning og kontrol af muldvarpesaks", category: "Muldvarpe", type: "Ydelse", unit: "saks", price: 100, vat: 25, active: true, description: "Eksempelpris for saks; tid i jorden og arbejdstid aftales særskilt." },
    { id: "yd-hund", name: "Muldvarpebekæmpelse med hund", category: "Muldvarpe", type: "Ydelse", unit: "hundetime", price: 625, vat: 25, active: true, description: "1–2 timer pr. hund. Egnethed, plads og adgang skal vurderes." },
    { id: "yd-snegle", name: "Snegleplan og manuel bekæmpelse", category: "Dræbersnegle", type: "Ydelse", unit: "time", price: 850, vat: 25, active: true, description: "Gennemgang af bed, indsamling og forslag til forebyggelse." },
    { id: "yd-aender", name: "Sneglebekæmpelse med ænder", category: "Dræbersnegle", type: "Ydelse", unit: "andetime", price: 625, vat: 25, active: true, description: "1 time; 2–10 ænder. Kun hvor plads og dyrevelfærd tillader det." },
    { id: "yd-bortskaffelse", name: "Bortskaffelse / kremering", category: "Bortskaffelse", type: "Ydelse", unit: "opgave", price: 10000, vat: 25, active: true, description: "Eksempel på tillægsydelse; leverandør, mængde og pris afklares." },
    { id: "yd-saeson", name: "Sæsonaftale — 4 besøg", category: "Abonnement", type: "Ydelse", unit: "år", price: 50000, vat: 25, active: true, description: "Demonstration af sæsonaftale. Ydelsens omfang fastlægges i en rigtig aftale." },
    { id: "pr-fælde", name: "Muldvarpesaks", category: "Muldvarpe", type: "Produkt", unit: "stk.", price: 100, vat: 25, active: true, description: "Eksempel på genanvendelig mekanisk fælde." },
    { id: "pr-net", name: "Beskyttelsesnet til højbed", category: "Forebyggelse", type: "Produkt", unit: "rulle", price: 395, vat: 25, active: true, description: "Fysisk barriere til plantebed; tilpas maskevidde og montering til stedet." },
    { id: "pr-sneglekant", name: "Sneglekant til højbed", category: "Dræbersnegle", type: "Produkt", unit: "sæt", price: 249, vat: 25, active: true, description: "Mekanisk kantprofil som eksempel på forebyggende tilbehør." },
    { id: "pr-kobberbaand", name: "Kobbertape til krukker", category: "Dræbersnegle", type: "Produkt", unit: "rulle", price: 89, vat: 25, active: true, description: "Eksempel på fysisk barriere til afgrænsede plantekrukker." }
  ];

  const firstNames = ["Alma", "Freja", "Clara", "Ida", "Emma", "Anna", "Sofia", "Ella", "Maja", "Agnes", "William", "Oscar", "Noah", "Carl", "Elias", "Lukas", "Malthe", "August", "Emil", "Anton"];
  const lastNames = ["Jensen", "Nielsen", "Hansen", "Pedersen", "Andersen", "Christensen", "Larsen", "Sørensen", "Rasmussen", "Jørgensen", "Møller", "Thomsen", "Poulsen", "Johansen", "Madsen", "Kristensen", "Olsen", "Knudsen", "Vestergaard", "Lund"];
  const streets = ["Birkevej", "Skovbrynet", "Havrevænget", "Solbakken", "Bøgealle", "Engtoften", "Møllevej", "Fyrrevej", "Havegade", "Kildebakken", "Lærkevej", "Markstien", "Egeparken", "Rosenvej", "Søvej", "Højager", "Digevej", "Fasanvænget", "Lindealle", "Kærvej"];
  const towns = [
    ["København", "1050"], ["Roskilde", "4000"], ["Odense", "5000"], ["Aarhus", "8000"], ["Aalborg", "9000"],
    ["Esbjerg", "6700"], ["Kolding", "6000"], ["Hillerød", "3400"], ["Vejle", "7100"], ["Næstved", "4700"],
    ["Helsingør", "3000"], ["Silkeborg", "8600"], ["Holbæk", "4300"], ["Svendborg", "5700"], ["Herning", "7400"],
    ["Fredericia", "7000"], ["Køge", "4600"], ["Randers", "8900"], ["Hørsholm", "2970"], ["Viborg", "8800"]
  ];
  const categories = ["Privat", "Privat", "Privat", "Erhverv"];
  const gardenTypes = ["Have", "Kolonihave", "Tagterrasse"];
  const sources = ["Hjemmeside", "Anbefaling", "Telefon", "Lokal annonce"];
  let state = 20261201;
  const random = (max) => {
    state = (state * 48271) % 2147483647;
    return state % max;
  };
  const customers = [];
  for (let i = 0; i < 100; i += 1) {
    const n = i + 1;
    const town = towns[i % towns.length];
    customers.push({
      id: `kunde-${String(n).padStart(3, "0")}`,
      name: `${firstNames[Math.floor(i / 20) + (i % 5)]} ${lastNames[i % lastNames.length]}`,
      type: categories[random(categories.length)],
      email: `kunde${String(n).padStart(3, "0")}@example.invalid`,
      phone: `+45 00 00 ${String(Math.floor(n / 100)).padStart(2, "0")} ${String(n % 100).padStart(2, "0")}`,
      address: `${streets[(i * 7) % streets.length]} ${1 + ((i * 13) % 89)}`,
      postalCode: town[1],
      city: town[0],
      garden: gardenTypes[random(gardenTypes.length)],
      source: sources[random(sources.length)],
      notes: "Fiktiv demo-kunde. Ønsker et overslag på havehjælp.",
      active: true
    });
  }

  const statuses = ["Afventer", "Planlagt", "Afsluttet", "Faktureret", "Annulleret"];
  const orders = [];
  const shuffledCustomers = [...customers];
  for (let i = shuffledCustomers.length - 1; i > 0; i -= 1) {
    const swap = random(i + 1);
    [shuffledCustomers[i], shuffledCustomers[swap]] = [shuffledCustomers[swap], shuffledCustomers[i]];
  }
  for (let i = 0; i < 155; i += 1) {
    const customer = i < shuffledCustomers.length ? shuffledCustomers[i] : customers[random(customers.length)];
    const item = catalog[random(catalog.length)];
    const quantity = item.id === "yd-saeson" || item.id === "yd-bortskaffelse" ? 1 : 1 + random(item.id === "yd-fælde" || item.id === "pr-fælde" ? 3 : 2);
    const status = statuses[random(statuses.length)];
    const year = status === "Afventer" || status === "Planlagt" ? 2027 : 2026;
    const month = 1 + random(12);
    const day = 1 + random(27);
    const orderNumber = String(i + 1).padStart(4, "0");
    orders.push({
      id: `ordre-${orderNumber}`,
      customerId: customer.id,
      itemId: item.id,
      itemName: item.name,
      unit: item.unit,
      unitPrice: item.price,
      quantity,
      date: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      status,
      notes: "Fiktiv eksempelordre — aftal altid omfang og vilkår."
    });
  }

  window.HAVERO_CRM_SEED = { version: 1, customers, catalog, orders };
})();
