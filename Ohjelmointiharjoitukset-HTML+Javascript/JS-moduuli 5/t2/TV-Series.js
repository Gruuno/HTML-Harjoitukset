// Hakee lomakkeen
const form = document.querySelector("#searchForm");

// Odottaa lomakkeen lähettämistä
form.addEventListener("submit", async function(event) {

    // Estää sivun uudelleenlatauksen
    event.preventDefault();

    // Hakee käyttäjän syöttämän hakusanan
    const searchWord = document.querySelector("#query").value.trim();

    // Tekee API-kyselyn URL-osoitteen hakusanan perusteella
    const url = "https://api.tvmaze.com/search/shows?q="
                + encodeURIComponent(searchWord);

    try {

        // Hakee tietoja TVMaze API:sta
        const response = await fetch(url);

        // Tarkistaa onnistuiko haku
        if (!response.ok) {
            throw new Error("Haku epäonnistui");
        }

        // Muodostaa vastauksen JSON-muotoon
        const data = await response.json();

        // Tulostaa hakutulokset Consoleen
        console.log(data);

    } catch (error) {

        // Tulostaa tarpeelliset virheilmoitukset Consoleen
        console.error("Virhe:", error);

    }

});
