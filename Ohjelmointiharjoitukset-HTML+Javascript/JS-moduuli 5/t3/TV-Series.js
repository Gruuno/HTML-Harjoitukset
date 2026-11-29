// Hakee lomakkeen
const form = document.querySelector("#searchForm");

// Hakee tulosten näyttämiseen tarkoitetun div-elementin
const results = document.querySelector("#results");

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

        // Poistaa vanhat hakutulokset
        results.innerHTML = '';

        // Käy kaikki hakutulokset läpi
        data.forEach(function(tvShow) {

            // Luo uuden "article" elementin
            const article = document.createElement("article");

            // Hakee sarjan kuva, jos sellasta edes onlöytyy
            const imageUrl = tvShow.show.image?.medium;

            // Lisää sarjan tiedot "article" elementtiin
            article.innerHTML = `
                <h2>${tvShow.show.name}</h2>

                <a href="${tvShow.show.url}" target="_blank">
                    ${tvShow.show.url}
                </a>

                ${imageUrl ? `<img src="${imageUrl}" alt="${tvShow.show.name}">` : ''}

                <div>${tvShow.show.summary || ''}</div>
            `;

            // Lisää "article" elementti HTML-sivulle
            results.appendChild(article);

        });

    } catch (error) {

        // Tulostaa mahdolliset virheilmoitukset Consoleen
        console.error("Virhe:", error);

    }

});
