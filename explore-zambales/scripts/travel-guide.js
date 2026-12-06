
// Display footer information
const currentYear = document.querySelector("#current-year");
const lastModified = document.querySelector("#last-modified");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent = document.lastModified;
}

// Packing checklist
const packingList = document.querySelector("#packing-list");
const packingProgress = document.querySelector("#packing-progress");

if (packingList && packingProgress) {
    const checkboxes = packingList.querySelectorAll('input[type="checkbox"]');

    // Load saved checklist from localStorage
    const savedItems = JSON.parse(
        localStorage.getItem("zambalesPackingList")
    ) || [];

    // Restore previously checked items
    checkboxes.forEach(checkbox => {
        checkbox.checked = savedItems.includes(checkbox.value);
    });

    // Update progress and save checklist
    function updatePackingProgress() {
        const checkedItems = Array.from(checkboxes)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value);

        localStorage.setItem(
            "zambalesPackingList",
            JSON.stringify(checkedItems)
        );

        packingProgress.textContent =
            `${checkedItems.length} of ${checkboxes.length} items packed`;
    }

    // Listen for checklist changes
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener("change", updatePackingProgress);
    });

    // Show initial progress
    updatePackingProgress();
}
