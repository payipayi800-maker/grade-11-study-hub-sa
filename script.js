
const searchInput = document.getElementById("searchInput");
const subjectCards = document.querySelectorAll(".subject-card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCards = 0;

    subjectCards.forEach(function (card) {
        const searchableText =
            (card.innerText + " " + card.dataset.search).toLowerCase();

        if (searchableText.includes(searchText)) {
            card.style.display = "block";
            visibleCards++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.hidden = visibleCards !== 0;
});
