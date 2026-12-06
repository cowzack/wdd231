
import { destinations } from "../data/destinations.mjs";

const destinationsContainer = document.querySelector("#destinations-container");
const categoryFilter = document.querySelector("#category-filter");
const destinationCount = document.querySelector("#destination-count");

// Display the current year
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Display the last modified date
const lastModified = document.querySelector("#last-modified");

if (lastModified) {
    lastModified.textContent = document.lastModified;
}

// Display destination cards
function displayDestinations(destinationList) {
    if (!destinationsContainer) return;

    destinationContainerMessage();

    destinationsContainer.innerHTML = destinationList.map(destination => `
        
    <article class="destination-card">
        <img
            src="${destination.image}"
            alt="${destination.name}"
            loading="lazy"
            width="400"
            height="250"
        >

        <div class="destination-card-content">
            <h3>${destination.name}</h3>

            <p class="destination-location">
                ${destination.municipality}, Zambales
            </p>

            <p>${destination.description}</p>

            <span class="destination-category">
                ${destination.category}
            </span>

            <button
                type="button"
                class="details-button"
                data-id="${destination.id}"
            >
                Learn More
            </button>
        </div>
    </article>

    `).join("");

    if (destinationCount) {
        destinationCount.textContent =
            `Showing ${destinationList.length} of ${destinations.length} destinations`;
    }
}

// Clear the loading message before rendering cards
function destinationContainerMessage() {
    destinationsContainer.innerHTML = "";
}

// Filter destinations by category
if (categoryFilter) {
    categoryFilter.addEventListener("change", () => {
        const selectedCategory = categoryFilter.value;

        const filteredDestinations = selectedCategory === "All"
            ? destinations
            : destinations.filter(destination =>
                destination.category === selectedCategory
            );

        displayDestinations(filteredDestinations);
    });
}

// Display all destinations when the page loads
displayDestinations(destinations);

// Destination details modal
const destinationDialog = document.querySelector("#destination-dialog");
const closeDialog = document.querySelector("#close-dialog");

if (destinationDialog && closeDialog) {

    destinationsContainer.addEventListener("click", event => {
        const button = event.target.closest(".details-button");

        if (!button) return;

        const selectedDestination = destinations.find(
            destination => destination.id === Number(button.dataset.id)
        );

        if (!selectedDestination) return;

        document.querySelector("#dialog-title").textContent =
            selectedDestination.name;

        document.querySelector("#dialog-location").textContent =
            `${selectedDestination.municipality}, Zambales`;

        document.querySelector("#dialog-description").textContent =
            selectedDestination.description;

        document.querySelector("#dialog-category").textContent =
            `Category: ${selectedDestination.category}`;

        destinationDialog.showModal();
    });

    closeDialog.addEventListener("click", () => {
        destinationDialog.close();
    });

    destinationDialog.addEventListener("click", event => {
        if (event.target === destinationDialog) {
            destinationDialog.close();
        }
    });
}