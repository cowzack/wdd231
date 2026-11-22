
// ==========================================
// MOBILE NAVIGATION
// ==========================================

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

// ==========================================
// JOIN PAGE FUNCTIONALITY
// ==========================================

// Set the timestamp when the page loads
const timestampField = document.querySelector("#timestamp");

if (timestampField) {
    timestampField.value = new Date().toISOString();
}

// Open membership information modals
const modalButtons = document.querySelectorAll("[data-modal]");

modalButtons.forEach(button => {
    button.addEventListener("click", () => {
        const modalId = button.getAttribute("data-modal");
        const modal = document.getElementById(modalId);

        if (modal) {
            modal.showModal();
        }
    });
});

// Close membership information modals
const closeButtons = document.querySelectorAll(".close-modal");

closeButtons.forEach(button => {
    button.addEventListener("click", () => {
        const modal = button.closest("dialog");

        if (modal) {
            modal.close();
        }
    });
});

// Close modal when clicking outside its content
document.querySelectorAll("dialog").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.close();
        }
    });
});
