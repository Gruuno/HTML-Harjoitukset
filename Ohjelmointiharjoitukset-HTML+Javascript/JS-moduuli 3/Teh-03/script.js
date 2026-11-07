let koirat = [];

// Kysyy koirien nimet käyttäjältä ja tallennetaan ne taulukkoon
for (let i = 0; i < 6; i++) {
    let nimi = prompt("Syötä koiran " + (i + 1) + " nimi:");
    koirat.push(nimi);
}

// Järjestää koirien nimet aakkosjärjestykseen ja kääntää tämään järjestyksen
koirat.sort().reverse();

// Luo HTML-luettelo koirien nimistä, käyttämällä <ul>
let koiraHtml = "<ul>";
for (let i = 0; i < koirat.length; i++) {
    koiraHtml += "<li>" + koirat[i] + "</li>";
}
koiraHtml += "</ul>";

document.body.innerHTML = koiraHtml;