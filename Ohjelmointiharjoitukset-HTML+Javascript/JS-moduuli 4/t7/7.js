// Hakee HTML-elementit
const target = document.getElementById("target");
const trigger = document.getElementById("trigger");

// Lisää triggerin ku hiiri tulee päälle. "picB"
trigger.addEventListener("mouseover", function() {
    target.src = "img/picB.jpg";
});

// Lisää triggerin 2 ku hiiri tulee päälle. "picA"
trigger.addEventListener("mouseout", function() {
    target.src = "img/picA.jpg";
});