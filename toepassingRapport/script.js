const bedrijf = {
    naam: "ZEBRHA",
    adviseur: "Leroy"
};

const inspectie = {
    datum: "8-4-2026",
    bevindingen: "geen bijzonderheden",
    resultaat: "voldoende"
};

function uitslag() {
    return `De inspectie is uitgevoerd door ${bedrijf.adviseur} van ${bedrijf.naam} op ${inspectie.datum}. \n\
    Er zijn ${inspectie.bevindingen} aangetroffen. Het resultaat van de inspectie is ${inspectie.resultaat}`
};

const rapport = document.getElementById("demo").innerHTML = uitslag();


const ball = document.getElementById('ball');
document.addEventListener('keydown', handleKeyPress);
let position = 0;

function handleKeyPress(e) {
    if (e.code === 'ArrowLeft') {
        position = position -10;
    }
    if (e.code === 'ArrowRight') {
        position = position + 10;
    }
    refresh();
}
function refresh() {
    ball.style.left = position + 'px';
}