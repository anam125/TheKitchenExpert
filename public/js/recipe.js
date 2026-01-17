
// Handle Navbar Navigation
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const target = e.target.getAttribute('href');
        if (target.startsWith("#")) {
            e.preventDefault();
            document.querySelector(target).scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Search Functionality

function searchCard(recipeCards) {
    const searchText = searchInput.value.toLowerCase();
    recipeCards.forEach((card) => {
        const title = card.querySelector(".card-title").textContent.toLowerCase();
        //const text = card.querySelector(".card-text").textContent.toLowerCase();
        if (title.includes(searchText)) { //|| text.includes(searchText)) {
            card.parentElement.style.display = "block";
        } else {
            card.parentElement.style.display = "none";
        }
    });
}

const searchBtn = document.getElementById("btnsearch");
const searchInput = document.getElementById("searchinput");
const recipeCards = document.querySelectorAll("#recipes .recipe-card");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        searchCard(recipeCards);
    });
}

if (searchBtn) {
    searchBtn.addEventListener("click", () => {
        searchCard(recipeCards);
    });
}