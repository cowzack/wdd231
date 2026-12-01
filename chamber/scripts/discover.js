
import { attractions } from "../data/discover.mjs";

// =====================================
// MOBILE NAVIGATION
// =====================================

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuButton.textContent = isOpen ? "✕" : "☰";
});

// =====================================
// DISPLAY ATTRACTIONS
// =====================================

const discoverGrid = document.querySelector("#discover-grid");

function displayAttractions(items) {
    discoverGrid.innerHTML = "";

    items.forEach((attraction) => {
        const card = document.createElement("article");
        card.classList.add("discover-card");

        const heading = document.createElement("h2");
        heading.textContent = attraction.name;

        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = attraction.image;
        image.alt = `View of ${attraction.name}`;
        image.width = 300;
        image.height = 200;
        image.loading = "lazy";

        figure.appendChild(image);

        const address = document.createElement("address");
        address.textContent = attraction.address;

        const description = document.createElement("p");
        description.textContent = attraction.description;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Learn More";

        button.addEventListener("click", () => {
            window.alert(
                `${attraction.name}\n\n${attraction.address}\n\n${attraction.description}`
            );
        });

        card.append(
            heading,
            figure,
            address,
            description,
            button
        );

        discoverGrid.appendChild(card);
    });
}

displayAttractions(attractions);

// =====================================
// VISITOR TRACKING
// =====================================

const visitorMessage = document.querySelector("#visitor-message");

const currentVisit = Date.now();
const previousVisit = localStorage.getItem("lastVisit");

if (!previousVisit) {
    visitorMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    const elapsedTime = currentVisit - Number(previousVisit);
    const oneDay = 24 * 60 * 60 * 1000;

    if (elapsedTime < oneDay) {
        visitorMessage.textContent =
            "Back so soon! Awesome!";
    } else {
        const daysSinceVisit = Math.floor(elapsedTime / oneDay);

        visitorMessage.textContent =
            `You last visited ${daysSinceVisit} ${
                daysSinceVisit === 1 ? "day" : "days"
            } ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);
