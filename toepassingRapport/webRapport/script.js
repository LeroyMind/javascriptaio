const klant = { 
    klantId: 1,
    naam: "Inprevo",
    adres: {
        straatNaam: 'Albert Plesmanweg',
        huisNummer: 10,
        postCode: '4335 AD',
        plaatsNaam: 'Goes',
        gemeente: 'Goes',
    },
    telefoonnummer: '0118 32 65 98',
}

const adviseur = {
    inspecteur: 'Leroy Minderman',
    bedrijf: "ZEBRHA",
}

const inspectie = {
    datum: new Date(),
    typeInspectie: "Brandscan bestaande bouw",
    gebreken: [
        {
            naam: "scootmobiel in EBVR",
            ernst: "Hoog",
            locatieGebrek: {
                verdieping: "begane grond",
                locatieOmschrijving: "inpandige gang"
            }
        },
        {
            naam: "doorvoering niet brandwerend",
            ernst: "Hoog",
            locatieGebrek: {
                verdieping: "begane grond",
                locatieOmschrijving: "inpandige gang",
            }
        },
        {
            naam: "brandblusser niet goed zichtbaar",
            ernst: "Gemiddeld",
            locatieGebrek: {
                verdieping: "1e verdieping",
                locatieOmschrijving: "keuken"
            }
        }
    ]
};

//ChatGPT code: later zelf schrijven
console.log("=== INSPECTIERAPPORT ===");
console.log(`Klant: ${klant.naam}`);
console.log(`Plaats: ${klant.adres.plaatsNaam}`);
console.log(`Inspecteur: ${adviseur.inspecteur}`);
console.log(`Datum: ${inspectie.datum}`);

console.log("\nGebreken:");

inspectie.gebreken.forEach((gebrek, index) => {
    console.log(`${index + 1}. ${gebrek.naam}`);
    console.log(`   Ernst: ${gebrek.ernst}`);
    console.log(`   Locatie: ${gebrek.locatieGebrek.verdieping} - ${gebrek.locatieGebrek.locatieOmschrijving}`);
});