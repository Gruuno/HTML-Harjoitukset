let luvut = [];

// Kysyy käyttäjältä viisi lukua ja tallentaa ne
for (let i = 0; i < 5; i++) {
    // Pyydetään luku ja muunnetaan se numeroksi
    let luku = Number(prompt("Syötä " + (i + 1) + ". luku:"));
    // Tallennetaan saatu luku taulukkoon
    luvut.push(luku);
}

console.log("Luvut päinvastaisessa järjestyksessä:");

// Tulostetaan luvut päinvastaisessa järjestyksessä
for (let i = luvut.length - 1; i >= 0; i--) {
    console.log(luvut[i]);
}