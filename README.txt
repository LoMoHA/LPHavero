HAVERO — DANSK

Åbn dist/index.html i din browser. Siden kræver ingen installation og bruger kun HTML, CSS og JavaScript.

Filer
- dist/index.html: forside
- dist/bekaempelse.html: metoder
- dist/bortskaffelse.html: bortskaffelse
- dist/priser.html: priser, abonnement og beregner
- dist/style.css: design og skærmtilpasning
- dist/script.js: danske og engelske tekster og funktioner
- dist/assets: lokale AI-genererede naturtro billeder og egne SVG-illustrationer uden eksterne billedafhængigheder

Kontakt
Der er ingen oplyst kontaktmodtager. Formularen gemmer en tekstfil lokalt og sender ikke oplysninger. Før rigtig kundekontakt skal firmanavn, kontaktoplysninger og en fungerende modtager tilføjes.

Prisgrundlag
Priserne er taget fra Projekt bekæmp.md. Personarbejde: 1.250 kr. inkl. moms pr. time, mindst fire timer. Hund: 625 kr. inkl. moms pr. hundetime, én til to timer. Ænder: 625 kr. inkl. moms pr. and for én time, to til ti ænder. Saks: 100 kr. pr. stk. plus 1 kr. pr. time i jorden. Beregneren behandler timebeløbet for sakse som slutpris; filen angiver ikke særskilt moms for dette tillæg. Årsabonnement: 50.000 kr. inkl. moms, fire besøg maj–oktober.

Skal afklares før offentlig lancering
- Rigtigt virksomhedsnavn, kontaktoplysninger og geografisk område. HaveRo er et foreslået navn.
- Om arbejdstid altid lægges oven i hunde, ænder og sakse. Beregneren viser tydeligt denne antagelse i metodevalget.
- Momsstatus for ekstra abonnementsbesøg à 10.000 kr.
- Materialepris for bekæmpelsesmiddel og øvrige uspecificerede udgifter.
- Bortskaffelsesordning, leverandør og dokumentation for eventuelle certificeringer og økologiske betegnelser.
- Om hunde og ænder er egnede til den konkrete opgave, især tagterrasser.

Kontrol
JavaScript-syntaks, generering af alle fire sider på begge sprog og syv priseksempler er kontrolleret. Browserforbindelsen var utilgængelig; mobiludseende, tastaturforløb og download er ikke visuelt afprøvet. Ingen browsergennemgang er påstået.

Udgivelse
Sites-projektet er registreret i .openai/hosting.json. Der er ikke udgivet en version, fordi Git ikke var tilgængelig. Projekt-id må genbruges ved senere udgivelse.

HAVERO — ENGLISH

Open dist/index.html in a browser. No installation is required; the site uses plain HTML, CSS and JavaScript.

Files
- dist/index.html: home
- dist/bekaempelse.html: methods
- dist/bortskaffelse.html: disposal
- dist/priser.html: pricing, subscription and calculator
- dist/style.css: design and responsive layout
- dist/script.js: Danish and English content and interactions
- dist/assets: local AI-generated photorealistic images and original SVG illustrations without external image dependencies

Contact
No recipient has been supplied. The form downloads a text file locally and sends no personal data. Add the real business name, contact details and a working recipient before using it for customer enquiries.

Pricing basis
Prices come from Projekt bekæmp.md. Labour: DKK 1,250 incl. VAT per hour, minimum four hours. Dogs: DKK 625 incl. VAT per dog-hour, one to two hours. Ducks: DKK 625 incl. VAT per duck for one hour, two to ten ducks. Traps: DKK 100 each plus DKK 1 per hour in the ground. The calculator treats the hourly trap supplement as a final price; the source does not separately specify its VAT treatment. Annual subscription: DKK 50,000 incl. VAT, four visits May–October.

Clarify before public launch
- Real business name, contact information and service area. HaveRo is a suggested name.
- Whether labour always applies in addition to dogs, ducks and traps. The method selector states this assumption.
- VAT treatment for extra subscription visits at DKK 10,000 each.
- Treatment material prices and other unspecified charges.
- Disposal arrangements, provider and evidence for any certification or organic claims.
- Suitability of animal-assisted methods for each task, particularly roof terraces.

Verification
JavaScript syntax, all four page generators in both languages and seven price cases were checked. Browser access was unavailable; mobile appearance, keyboard flows and downloads were not visually tested.

Publication
The Sites project is registered in .openai/hosting.json. Nothing has been published because Git was unavailable. Reuse that project ID when publishing later.

BILLEDOPDATERING / IMAGE UPDATE
Dansk: Fem nye naturtro, fiktive billeder er genereret med det indbyggede imagegen-værktøj: have, kolonihave, tagterrasse, havemand med hund og ænder samt and med snegl. Billederne ligger i dist/assets med filnavne, der ender på -photo.png. De oprindelige prompts og billedstier findes i billedprompts.json. Bortskaffelse sammenlignes nu mellem en lokal, økologisk mulighed og almindelig bortskaffelse. Billederne er visuelt gennemset. Sidernes kode, tekster og lokale links er kontrolleret på begge sprog; browserlayout er fortsat ikke visuelt kontrolleret.
English: Five new photorealistic fictional images were created with built-in imagegen: garden, allotment, roof terrace, gardener with dog and ducks, and a duck holding a slug. Images are saved in dist/assets with filenames ending in -photo.png. Original prompts and image paths are in billedprompts.json. Disposal now compares a local ecological option with conventional disposal. The generated images were visually inspected. Page code, text and local links were checked in both languages; browser layout remains visually unverified.

RESPONSIV OPDATERING / RESPONSIVE UPDATE
Dansk: Layoutet er nu mobilbaseret med trin ved 600, 900 og 1100 px. Mobilmenu bruges indtil 1100 px. Formularfelter har 16 px tekst for at undgå automatisk indzoomning på iPhone. Billeder tilpasser sig kolonnerne, prisoversigt og beregner står under hinanden på tablet, og lange tekster kan ombrydes. Menutilstand, Escape, fokus og nulstilling ved skærmskift er kontrolleret i JavaScript på begge sprog. Browserens sidetekst kunne aflæses i Vivaldi, men mobilforhåndsvisningen kunne ikke styres pålideligt. Fuld visuel kontrol ved mobil- og tabletbredder er derfor ikke gennemført.
English: The layout is now mobile-first with breakpoints at 600, 900 and 1100 px. The collapsed menu is used below 1100 px. Form inputs use 16 px text to avoid automatic iPhone zoom. Images adapt to their columns; pricing and calculator stack on tablets, and long text can wrap. Menu state, Escape, focus and reset on breakpoint changes were checked in JavaScript in both languages. Page text was accessible in Vivaldi, but mobile preview could not be controlled reliably, so a full visual review at mobile and tablet widths has not been completed.

KUNDEANMELDELSER OG VIDEO / CUSTOMER REVIEWS AND VIDEO
Dansk: kundeanmeldelser.html er tilføjet i navigation og sidefod på begge sprog. Tre tekster er tydeligt markeret som fiktive anmeldelseseksempler. Ingen samlet stjernebedømmelse eller virkelige kunder påstås. Videoen er ikke genereret: Runway er fundet som relevant værktøj, men var ikke installeret/forbundet. Siden viser derfor et forhåndsbillede og en planlagt varighed, ikke en afspilningsknap til en manglende fil. Drejebogen i video-brief.txt beskriver præcis 20 sekunder, og undertekstfiler ligger i dist/assets. Sidens routing, danske og engelske tekster, links og alle referenced billedfiler er kontrolleret med Node. Videoafspilning og færdigt browserlayout er ikke kontrolleret. Mobilmenu bruges nu op til 1200 px for at give plads til det fjerde menupunkt.
English: kundeanmeldelser.html is linked in navigation and footer in both languages. Three texts are clearly labelled fictional review examples. No aggregate star rating or real customers are claimed. The video has not been generated: Runway was found as a suitable tool but was not installed/connected. The page therefore displays a preview image and planned duration rather than a playback button for a missing file. video-brief.txt specifies exactly 20 seconds; subtitle files are saved in dist/assets. Routing, Danish and English content, links and referenced image files were checked with Node. Video playback and final browser layout were not checked. The collapsed menu is now used below 1200 px to accommodate the fourth navigation item.

COOKIEPOLITIK — DANSK
Cookiepolitik findes i dist/cookiepolitik.html og er linket i sidefoden på alle sider. DA/EN skifter hele politikken. Indholdet beskriver kun den gennemgåede lokale kode: ingen cookies, statistik eller reklamesporing; kun havero-language i localStorage efter et aktivt sprogskift. Lageret har ingen automatisk udløbsdato. Knappen sletter kun denne nøgle; andre data berøres ikke. Den viste sprogversion fortsætter indtil næste indlæsning. file:// kan have særskilt lager pr. fil afhængigt af browseren. Ved blokeret lager virker siden fortsat.
Før offentlig lancering: Indsæt rigtig ejer og kontaktadresse i cookieCopy i script.js. Kontroller den faktiske hosting og eventuelle nye tredjepartstjenester. Tilføjes samtykkekrævende teknologier, skal de blokeres inden samtykke, og afvisning samt tilbagekaldelse skal fungere. Officiel vejledning: https://digst.dk/tilsyn/cookieregler/ . Aktuel vejledning kunne ikke hentes under denne ændring på grund af manglende webadgang; ændringen er ikke en juridisk godkendelse.

COOKIE POLICY — ENGLISH
The policy is at dist/cookiepolitik.html, linked from every page footer. DA/EN switches the full policy. It describes the reviewed local code only: no cookies, analytics or advertising tracking; only havero-language in localStorage after an explicit language switch. Storage has no automatic expiry. The reset button deletes this key only and leaves other data untouched. The displayed language continues until the next load. file:// storage may differ per file and browser. The site still works when storage is blocked.
Before public launch: Add the actual owner and contact address to cookieCopy in script.js. Check actual hosting and any new third-party services. Technologies requiring consent must remain blocked until consent, with working refusal and withdrawal. Official guidance: https://digst.dk/tilsyn/cookieregler/ . Current guidance could not be retrieved during this change because web access was unavailable; this change is not legal approval.

Kontrol af cookieopdateringen / Cookie update verification
Dansk: JavaScript-syntaks og generering af alle seks sider på begge sprog er kontrolleret med Node. Lokale links og filer, danske specialtegn, sletning af kun sprogvalget, gentagen sletning og blokeret lager er kontrolleret. Browseradgangen var utilgængelig, så visuelt layout og funktion i en rigtig browser er ikke kontrolleret. Ændringerne er gemt lokalt og ikke udgivet.
English: JavaScript syntax and generation of all six pages in both languages were checked with Node. Local links and files, Danish characters, deletion of only the language preference, repeated deletion and blocked storage were checked. Browser access was unavailable, so visual layout and behavior in a real browser were not verified. Changes are saved locally and have not been published.


COOKIEBANNER / COOKIE BANNER
Dansk: Alle sider viser et informationsbanner: »Vi bruger ikke cookies i øjeblikket«. Banneret nævner sprogvalg i lokalt lager og linker til cookiepolitikken. »Luk besked« skjuler banneret på den aktuelle side, også ved sprogskift. Ved genindlæsning eller åbning af en anden underside vises det igen. Lukningen gemmes kun i sidens hukommelse og opretter hverken cookies eller ekstra browserlager. Banneret står i sidens normale layout og dækker ikke indhold. Cookiepolitikken er opdateret til at forklare banneret.
English: All pages display an information banner: “We currently do not use cookies”. It mentions language preference in local storage and links to the policy. “Close message” hides the banner on the current page, including across language changes. Reloading or opening another page displays it again. Dismissal is kept only in page memory, adding no cookies or browser storage. The banner uses normal document flow and does not cover content. The policy now explains the banner.

HAVERO CRM-DEMO
Dansk: Den separate CRM-demo åbnes på dist/crm.html. Fra hjemmesiden finder du den også via linket »CRM-demo« i sidefoden. Startdatabasen ligger separat i dist/crm-data.js og indeholder 100 fiktive kunder, 12 produkter/ydelser, 155 ordrer og 10 reklamationer fordelt på kunderne. dist/crm.js styrer kunde-, katalog-, ordre- og reklamationsformularer, søgning, statusser og lokal lagring; dist/crm.css står for CRM-layoutet. Opret eller redigér kunder, produkter, ydelser, ordrer og reklamationer. En reklamationssag kan kobles til en kunde og ordre og håndteres med status, prioritet, kundedialog (beskeder beregnet til kunden) og særskilte virksomhedsnoter. Kundedialogen er ikke en faktisk kundeportal, og virksomhedsnoterne er ikke adgangsbeskyttet. JSON-backup kan eksporteres og importeres; ældre backupfiler uden reklamationer får demoens reklamationseksempler ved import. »Nulstil demo« gendanner startdata.

GitHub Pages: .github/workflows/pages.yml udgiver automatisk filerne fra dist/ ved push til main. Vælg »GitHub Actions« under repository Settings → Pages. Siden, inklusive den fiktive CRM-demo, er offentligt tilgængelig; et privat repository gør ikke selve Pages-siden privat. GitHub-planen skal tillade Pages for private repositories.

VIGTIGT: Demoen bruger kun localStorage i den aktuelle browser. Der er ingen server, login, adgangskontrol, krypteret central database, synkronisering eller central backup. Brug den aldrig med rigtige kunder eller personoplysninger. Siderne er statiske og kan åbnes lokalt eller hostes med filerne i dist. Fiktive e-mailadresser bruger example.invalid, og telefonnumrene begynder med 00 og er ugyldige testnumre. Produkt- og ydelsespriser er eksempler, ikke verificerede tilbud. En rigtig driftsløsning kræver en serverdatabase, login/roller, sikker backup, adgangslogning og en gennemgang af persondataregler.

English: Open the separate CRM demo at dist/crm.html or follow the “CRM-demo” link in the website footer. The standalone seed database in dist/crm-data.js contains 100 fictional customers, 12 products/services, 155 orders and 10 complaints linked to customers. dist/crm.js provides customer, catalogue, order and complaint forms, search, statuses and local persistence; dist/crm.css styles the CRM. Create or edit records and handle complaints with a customer/order link, status, priority, customer-facing dialogue and separate company notes. The customer dialogue is not a real customer portal, and company notes are not access-protected. JSON backups can be exported and imported; older backups without complaints are populated with the demo complaint examples on import. “Nulstil demo” restores the original seed data.

GitHub Pages: .github/workflows/pages.yml automatically publishes the files in dist/ after a push to main. Choose “GitHub Actions” under repository Settings → Pages. The website, including the fictional CRM demo, is publicly accessible; a private repository does not make the Pages website private. Your GitHub plan must support Pages for private repositories.

IMPORTANT: The demo uses localStorage in the current browser only. It has no server, login, access control, encrypted central database, synchronization or central backup. Never use it with real customers or personal information. The pages are static and can be opened locally or hosted from dist. Fictional email addresses use example.invalid, and phone numbers are marked as invalid test numbers. Product/service prices are examples, not verified offers. A real production system needs a server database, authentication/roles, secure backups, access logging and a personal-data compliance review.
