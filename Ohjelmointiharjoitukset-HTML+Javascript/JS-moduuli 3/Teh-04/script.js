let luvut = [];

while (true) {
    let syote = Number(prompt("Syötä luku (0 lopettaa):"));
    
    // Silmukka lopetetaan, jos styötettu numero on 0
    if (syote === 0) {
        break;
    }
    
    luvut.push(syote);
}

// Järjestetään luvut suurimmasta pienimpään
luvut.sort((a, b) => b - a);

console.log("Luvut suurimmasta pienimpään:");
for (let i = 0; i < luvut.length; i++) {
    console.log(luvut[i]);
}