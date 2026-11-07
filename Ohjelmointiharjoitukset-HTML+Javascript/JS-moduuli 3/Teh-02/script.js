// Kysytään osallistujien määrä
let maara = Number(prompt("Syötä osallistujien lukumäärä:"));
let osallistujat = [];

// Kysytään nimet ja tallennetaan ne taulukkoon
for (let i = 0; i < maara; i++) {
    let nimi = prompt("Syötä osallistujan " + (i + 1) + " nimi:");
    osallistujat.push(nimi);
}

// Järjestetään nimet aakkosjärjestykseen
osallistujat.sort();

// Luodaan HTML-luettelo osallistujista
let listaHtml = "<ol>";
for (let i = 0; i < osallistujat.length; i++) {
    listaHtml += "<li>" + osallistujat[i] + "</li>";
}
listaHtml += "</ol>";

document.body.innerHTML = listaHtml;