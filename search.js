const searchInput = document.querySelector("#recipe-search");
const recipeCards = document.querySelectorAll(".recipe-card");
const searchMessage = document.querySelector("#search-message");
function searchRecipes() {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;
    recipeCards.forEach(function(card) {
        const recipeText = card.textContent.toLowerCase();
        const isFound = recipeText.includes(searchText);
        if (isFound) {
            card.hidden = false;
            visibleCount++;
        } else {
            card.hidden = true;
        }
    });
    if (visibleCount === 0) {
        searchMessage.textContent = "No recipes found.";
    } else {
        searchMessage.textContent = "Found recipes: " + visibleCount;
    }
}
searchInput.addEventListener("input", searchRecipes);
const recipeId = window.location.hash.substring(1);
if (recipeId) {
    const targetRecipe = document.getElementById(recipeId);
    if (targetRecipe) {
        const recipeDetails = targetRecipe.querySelector("details");
        if (recipeDetails) {
            recipeDetails.open = true;
        }
        targetRecipe.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}