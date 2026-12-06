
const submissionDetails = document.querySelector("#submission-details");

// Read submitted information from the URL
const urlParameters = new URLSearchParams(window.location.search);

const visitorName = urlParameters.get("name");
const visitorEmail = urlParameters.get("email");
const visitorInterest = urlParameters.get("interest");
const visitorMessage = urlParameters.get("message");

// Display the current year and last modified date
const currentYear = document.querySelector("#current-year");
const lastModified = document.querySelector("#last-modified");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent = document.lastModified;
}

// Display the submitted information safely
if (submissionDetails) {
    if (visitorName && visitorEmail && visitorInterest && visitorMessage) {
        const details = [
            ["Name", visitorName],
            ["Email", visitorEmail],
            ["Interest", visitorInterest],
            ["Message", visitorMessage]
        ];

        details.forEach(([label, value]) => {
            const paragraph = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = `${label}: `;
            paragraph.appendChild(strong);
            paragraph.appendChild(document.createTextNode(value));

            submissionDetails.appendChild(paragraph);
        });
    } else {
        submissionDetails.textContent =
            "No complete submission was found. Please return to the About page and submit the form.";
    }
}
