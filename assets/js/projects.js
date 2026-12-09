function webProject(id, title, domain, slug, type, description, features) {
  return {
    id, title, type, description, features, category: "web", url: `https://${domain}/`,
    caseUrl: `https://craftio-design.website/projects/${slug}/`,
    images: [
      ["desktop", "desktop"], ["mobile", "mobile"],
      ["desktop-detail", "desktopDetail"], ["mobile-detail", "mobileDetail"]
    ].map(([filename, label]) => ({ filename: `${id}-${filename}`, label })),
    cover: `${id}-cover`
  };
}

function collection(id, category, title, description, images) {
  return {
    id, category, title, description,
    images: images.map(([filename, en, sq]) => ({ filename, label: [en, sq] }))
  };
}

const projects = [
  {
    id: "sparkassen-eisdom",
    category: "web",
    title: "Sparkassen-Eisdom",
    type: ["Figma web design · Germany", "Dizajn web në Figma · Gjermani"],
    description: [
      "A German-language website design for the ice arena in Halle (Saale), with desktop and mobile layouts.",
      "Dizajn në gjermanisht për faqen e arenës së akullit në Halle (Saale), me versione për kompjuter dhe celular."
    ],
    features: [
      ["A homepage that brings together skating, opening hours, tickets and prices",
       "Kryefaqe me informacion për patinazhin, oraret, biletat dhe çmimet"],
      ["Sections for schools and groups, business and events",
       "Seksione për shkolla dhe grupe, biznese dhe evente"],
      ["A dedicated mobile navigation design",
       "Dizajn i posaçëm i menusë për celular"]
    ],
    summaryDe: "Responsives Webdesign in Figma für den Sparkassen-Eisdom in Halle (Saale). Der Entwurf zeigt die Startseite für Desktop und Smartphone sowie das geöffnete Mobilmenü. Öffnungszeiten, Tickets, Preise und Veranstaltungsangebote sind direkt auf der Startseite zu finden.",
    cover: "sparkassen-eisdom-cover",
    images: [
      { filename: "sparkassen-eisdom-cover", label: ["Desktop homepage", "Kryefaqja në kompjuter"] },
      { filename: "sparkassen-eisdom-mobile", label: ["Mobile homepage", "Kryefaqja në celular"] },
      { filename: "sparkassen-eisdom-menu", label: ["Open mobile menu", "Menuja e hapur në celular"] },
      {
        filename: "sparkassen-eisdom-desktop-full", fullPage: "desktop",
        label: ["Full desktop page · scroll to explore", "Faqja e plotë në kompjuter · lëviz për ta parë"]
      },
      {
        filename: "sparkassen-eisdom-mobile-full", fullPage: "mobile",
        label: ["Full mobile page · scroll to explore", "Faqja e plotë në celular · lëviz për ta parë"]
      }
    ]
  },
  webProject("connexa", "CONNEXA", "connexa.com.ua", "connexa",
    ["E-commerce", "Dyqan online"],
    ["An online store for 3D-printing filament, with a catalogue organised around materials and product variants.",
     "Dyqan online për filament printimi 3D, me katalog të organizuar sipas materialeve dhe varianteve të produkteve."],
    [["Material catalogue and product specifications", "Katalog materialesh dhe specifikime produktesh"],
     ["Selection of filament colour and weight", "Zgjedhja e ngjyrës dhe peshës së filamentit"],
     ["Product pages, basket and checkout", "Faqe produktesh, shportë dhe përfundim porosie"]]),
  webProject("diakom", "DIAKOM", "diakom.com.ua", "diakom",
    ["Legal services landing page", "Faqe për shërbime juridike"],
    ["A focused website for a trademark registration service, from checking a name to submitting an application.",
     "Faqe për regjistrimin e markave tregtare, nga kontrolli i emrit deri te dorëzimi i aplikimit."],
    [["Trademark name verification", "Verifikimi i emrit të markës"],
     ["Registration process and service information", "Hapat e regjistrimit dhe informacion për shërbimin"],
     ["Application form with image upload", "Formular aplikimi me ngarkim imazhi"]]),
  webProject("sova-dent", "SOVA DENT", "sovadent.com.ua", "sovadent",
    ["Clinic website", "Faqe për klinikë"],
    ["A dental clinic website that helps patients find information about treatments, specialists, prices and how to get in touch.",
     "Faqe për një klinikë dentare ku pacientët gjejnë trajtimet, specialistët, çmimet dhe kontaktet."],
    [["Treatment cards and detailed service pages", "Karta trajtimesh dhe faqe me përshkrime të hollësishme"],
     ["Specialist information and pricing", "Informacion për specialistët dhe çmimet"],
     ["Clinic and contact pages", "Faqe për klinikën dhe kontaktet"]]),
  webProject("lirus", "LIRUS & NOVITA", "lirus.com.ua", "lirus",
    ["Wholesale catalogue", "Katalog për shitje me shumicë"],
    ["A wholesale catalogue for women’s headwear, organised by brand and collection.",
     "Katalog i kapelave për gra për shitje me shumicë, i organizuar sipas markave dhe koleksioneve."],
    [["Collections and product photography", "Koleksione dhe fotografi produktesh"],
     ["Product pages with colour options, materials and sizes", "Faqe produktesh me variante ngjyrash, materiale dhe madhësi"],
     ["Wholesale order basket", "Shportë për porosi me shumicë"]]),
  webProject("tu-pareja", "TU PAREJA UCRANIANA", "tuparejaucraniana.com", "tupareja",
    ["Agency website", "Faqe për agjenci"],
    ["A Spanish-language website for an international matchmaking agency, with searchable profiles and a clear path to registration.",
     "Faqe në spanjisht për një agjenci ndërkombëtare njohjesh, me kërkim profilesh dhe mundësi regjistrimi."],
    [["Profile catalogue and advanced search", "Katalog profilesh dhe kërkim i avancuar"],
     ["Service and agency information pages", "Faqe shërbimesh dhe informacion për agjencinë"],
     ["Registration forms", "Formularë regjistrimi"]]),
  webProject("4sezona", "4SEZONA", "4sezona-up.com.ua", "4sezona",
    ["E-commerce", "Dyqan online"],
    ["A gardening and agricultural supply store for seeds, fertilisers and plant care products.",
     "Dyqan për kopshtari dhe bujqësi me fara, plehra dhe produkte për kujdesin e bimëve."],
    [["Product categories, catalogue and sorting", "Kategori, katalog produktesh dhe renditje"],
     ["Product pages with images and prices", "Faqe produktesh me fotografi dhe çmime"],
     ["Basket and order placement", "Shportë dhe vendosje porosish"]]),
  webProject("hedonic", "HEDONIC", "hedonic.ua", "hedonic",
    ["Beauty e-commerce", "Dyqan online kozmetike"],
    ["A cosmetics store with dedicated sections for makeup, skincare and gift sets.",
     "Dyqan kozmetike me seksione të veçanta për grim, kujdes të lëkurës dhe sete dhuratash."],
    [["Cosmetics categories and product pages", "Kategori kozmetike dhe faqe produktesh"],
     ["Checkout for online orders", "Përfundim i porosive online"],
     ["Brand information and points of sale", "Informacion për markën dhe pikat e shitjes"]]),
  {
    ...collection("craftio", "web", "Craftio Design",
      ["My web design and development site for small and growing businesses.",
       "Faqja ime e dizajnit dhe zhvillimit web për biznese të vogla dhe në rritje."],
      [["craftio-hero", "Craftio Design homepage artwork", "Imazhi kryesor i faqes Craftio Design"]]),
    type: ["Studio website", "Faqe studioje"],
    url: "https://craftio-design.website/",
    features: [["Multilingual content and project case studies", "Përmbajtje në disa gjuhë dhe prezantime projektesh"],
               ["Service pages and project enquiry flow", "Faqe shërbimesh dhe formular për kërkesa projektesh"]]
  },
  collection("packaging", "graphic", ["Packaging design", "Dizajn ambalazhesh"],
    ["Packaging mockups and dielines for footwear, automotive parts and dairy products.",
     "Vizualizime dhe shpalosje ambalazhesh për këpucë, pjesë automjetesh dhe produkte qumështi."], [
    ["arianna", "ARianna shoe box mockup", "Vizualizim i kutisë së këpucëve ARianna"],
    ["li-angel", "Li Angel shoe box mockup", "Vizualizim i kutisë së këpucëve Li Angel"],
    ["glo", "GLO automotive parts dieline", "Shpalosje ambalazhi për pjesë automjetesh GLO"],
    ["favorit", "Favorit chain guide box", "Kuti Favorit për udhëzuesin e zinxhirit"],
    ["cc20", "CC20 repair kit box", "Kuti për kompletin e riparimit CC20"],
    ["ina", "INA / Schaeffler box dieline", "Shpalosje kutie INA / Schaeffler"],
    ["kviten-vacuum", "Kviten vacuum packaging", "Ambalazh vakumi Kviten"],
    ["kviten-cream", "Kviten cream cheese packaging", "Ambalazh Kviten për djathë krem"]
  ]),
  collection("labels", "graphic", ["Label design", "Dizajn etiketash"],
    ["Food, retail and technical labels, from dairy products to filament spools and footwear.",
     "Etiketa ushqimore, tregtare dhe teknike, nga produktet e qumështit te bobinat e filamentit dhe këpucët."], [
    ["connexa-label", "CONNEXA filament spool label", "Etiketë CONNEXA për bobinë filamenti"],
    ["yako-borsch", "Yako borscht label", "Etiketë Yako për bazë supe borsh"],
    ["yako-adzhyka", "Yako Adzhyka sauce label", "Etiketë Yako për salcën Adzhyka"],
    ["elza", "EL-ZA chinchilla feed label", "Etiketë EL-ZA për ushqim çinçilash"],
    ["kviten-yantar", "Kviten Yantar cheese label", "Etiketë për djathin Yantar të Kviten"],
    ["slobozhanka-mozzarella", "Slobozhanka mozzarella label", "Etiketë Slobozhanka për mocarela"],
    ["slobozhanka-suluguni", "Slobozhanka suluguni label", "Etiketë Slobozhanka për suluguni"],
    ["bak-electric", "BAK Electric fuse backing card", "Karton ambalazhi BAK Electric për siguresa"],
    ["phc", "PHC automotive identification label", "Etiketë identifikimi PHC për pjesë automjetesh"],
    ["shark", "Shark footwear label", "Etiketë këpucësh Shark"]
  ]),
  collection("catalogues", "graphic", ["Catalogues & brochures", "Katalogë dhe broshura"],
    ["Headwear catalogue covers, interior product layouts and a promotional brochure.",
     "Kopertina katalogësh kapelash, faqe të brendshme për produkte dhe një broshurë reklamuese."], [
    ["lirus-headwear-cover", "Lirus & Novita headwear catalogue cover", "Kopertina e katalogut të kapelave Lirus & Novita"],
    ["lirus-headwear-spread", "Lirus & Novita interior catalogue page", "Faqe e brendshme e katalogut Lirus & Novita"],
    ["lirus-cap-cover", "Lirus baseball-cap catalogue cover", "Kopertina e katalogut të kapelave të bejsbollit Lirus"],
    ["lirus-cap-spread", "Lirus interior product layout", "Faqe e brendshme produktesh Lirus"],
    ["led-profit", "LED Profit promotional brochure", "Broshurë reklamuese LED Profit"]
  ]),
  collection("identity", "graphic", ["Logo & visual identity", "Logo dhe identitet vizual"],
    ["Logo presentations for Avtozalizo and Lirus & Novita.",
     "Prezantime logosh për Avtozalizo dhe Lirus & Novita."], [
    ["lirus-logo", "Lirus & Novita logo presentation", "Prezantim i logos Lirus & Novita"],
    ["avtozalizo", "Avtozalizo logo presentation", "Prezantim i logos Avtozalizo"]
  ]),
  collection("print", "graphic", ["Print design", "Dizajn për shtyp"],
    ["Print-ready designs for a business card, a retail hang tag and a quarterly calendar.",
     "Dizajne për shtyp për një kartëvizitë, një etiketë të varur dhe një kalendar tremujor."], [
    ["reviver", "REVIVER hang tag mockup", "Vizualizim i etiketës së varur REVIVER"],
    ["diakom-calendar", "DIAKOM quarterly calendar artwork", "Dizajni i kalendarit tremujor DIAKOM"],
    ["accounting-card", "Accounting services business card", "Kartëvizitë për shërbime kontabiliteti"]
  ]),
  collection("outdoor", "advertising", ["Outdoor advertising", "Reklamë e jashtme"],
    ["Fabricated and installed storefront and projecting signs.",
     "Tabela të prodhuara dhe të montuara në fasada e hyrje dyqanesh."], [
    ["kvity", "KVITY storefront signage", "Tabela në fasadën e dyqanit KVITY"],
    ["kvitucha-tucha", "Kvitucha Tucha projecting sign", "Tabela pingule e Kvitucha Tucha"],
    ["pet-shop-sign", "Pet shop entrance sign", "Tabela në hyrjen e dyqanit për kafshë"],
    ["pure-house", "PURE HOUSE finished plaque", "Pllaka e përfunduar PURE HOUSE"],
    ["mirror-panel", "Mirror-finish workshop panel", "Panel me sipërfaqe pasqyre në punishte"]
  ]),
  collection("signs", "advertising", ["Illuminated signs", "Tabela me ndriçim"],
    ["An illuminated sign and wall panels photographed in the workshop and after installation.",
     "Tabelë dhe panele me ndriçim, fotografuar në punishte dhe pas montimit."], [
    ["new-vegas", "NEW VEGAS illuminated sign", "Tabela me ndriçim NEW VEGAS"],
    ["marvel-dc", "Installed MARVEL / DC light panels", "Panelet me ndriçim MARVEL / DC pas montimit"]
  ]),
  collection("lightboxes", "advertising", ["Lightboxes", "Kuti ndriçuese"],
    ["Illuminated decorative panels photographed with their lighting on.",
     "Panele dekorative të fotografuara me ndriçimin e ndezur."], [
    ["star-wars", "STAR WARS illuminated panel", "Paneli me ndriçim STAR WARS"],
    ["illustrated-lightbox", "Decorative illustrated lightbox", "Kuti ndriçuese me ilustrim"],
    ["decorative-light", "Three-dimensional decorative light", "Ndriçues dekorativ tredimensional"]
  ]),
  collection("vehicle", "advertising", ["Vehicle branding", "Brandim automjetesh"],
    ["Applied vinyl graphics for PRYRODA trucks and vans.",
     "Grafikë me folie të aplikuara në kamionët dhe furgonët e PRYRODA."], [
    ["pryroda-truck-side", "PRYRODA truck side wrap", "Veshje me folie në anën e kamionit PRYRODA"],
    ["pryroda-truck-rear", "PRYRODA truck rear doors", "Dyert e pasme të kamionit PRYRODA"],
    ["pryroda-van-side", "PRYRODA van side wrap", "Veshje me folie në anën e furgonit PRYRODA"],
    ["pryroda-van-front", "PRYRODA finished van wrap", "Furgoni PRYRODA pas veshjes me folie"]
  ]),
  collection("window", "advertising", ["Window branding", "Brandim vitrinash"],
    ["Printed advertising film applied to retail and bank windows.",
     "Folie reklamuese të shtypura dhe të aplikuara në vitrina dyqanesh dhe bankash."], [
    ["otp-bank", "OTP BANK window graphics", "Folie reklamuese në vitrinën e OTP BANK"],
    ["pet-shop-window", "Pet shop window graphics", "Folie reklamuese në vitrinën e dyqanit për kafshë"],
    ["vet-storefront", "Veterinary pharmacy entrance graphics", "Grafikë në hyrjen e farmacisë veterinare"]
  ]),
  collection("large-format", "advertising", ["Large-format printing", "Printim në format të madh"],
    ["Workshop prints and in-store promotional materials.",
     "Materiale të shtypura në punishte dhe elemente promocionale për dyqane."], [
    ["large-format", "Printed advertising sheets in the workshop", "Materiale reklamuese të shtypura në punishte"],
    ["carnilove", "Finished CARNILOVE promotional cut-outs", "Figura reklamuese të përfunduara për CARNILOVE"],
    ["product-stands", "Assembled product display stands", "Stenda produktesh pas montimit"]
  ]),
  collection("canvas", "advertising", ["Canvas printing", "Printim në kanavacë"],
    ["Decorative prints on canvas, stretched on wooden frames.",
     "Printime dekorative në kanavacë, të tendosura mbi korniza druri."], [
    ["canvas-decorative", "Decorative portrait printed on canvas", "Portret dekorativ i printuar në kanavacë"],
    ["canvas-interior", "Canvas print installed in an interior", "Printim në kanavacë i vendosur në ambient"]
  ])
];
