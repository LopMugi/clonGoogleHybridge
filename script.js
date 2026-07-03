const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const luckyBtn = document.getElementById("luckyBtn");

function buscar() {
    const texto = input.value.trim();

    if (texto === "") return;

    window.location.href =
        `https://www.google.com/search?q=${encodeURIComponent(texto)}`;
}

form.addEventListener("submit", function(e){
    e.preventDefault();
    buscar();
});

luckyBtn.addEventListener("click", buscar);