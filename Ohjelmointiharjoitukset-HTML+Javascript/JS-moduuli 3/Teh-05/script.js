let annetutLuvut = [];

while (true) {
    let syote = Number(prompt("Syötä luku:"));
    
    // Tarkistaa, onko syötetty luku jo annettu
    if (annetutLuvut.includes(syote)) {
        alert("Luku " + syote + " on jo annettu!");
        break; // Lopetetaan silmukka, jos luku on jo annettu
    }
    
    annetutLuvut.push(syote);
}

// Järjestää numerot nousevaan järjestykseen
annetutLuvut.sort((a, b) => a - b);

console.log("Annetut luvut nousevassa järjestyksessä:");
for (let i = 0; i < annetutLuvut.length; i++) {
    console.log(annetutLuvut[i]);
}