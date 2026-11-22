
// Get the submitted form information from the URL
const params = new URLSearchParams(window.location.search);

// Get the application details container
const container = document.querySelector("#application-details");

// Required form information
const applicationFields = [
    ["First Name", "firstName"],
    ["Last Name", "lastName"],
    ["Email Address", "email"],
    ["Mobile Phone Number", "phone"],
    ["Business Name", "businessName"]
];

// Display submitted information
applicationFields.forEach(([label, fieldName]) => {
    const value = params.get(fieldName);

    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = `${label}: `;
    paragraph.append(strong, document.createTextNode(value || "Not provided"));

    container.appendChild(paragraph);
});

// Display the application timestamp
const timestamp = params.get("timestamp");
const timestampParagraph = document.createElement("p");
const timestampLabel = document.createElement("strong");

timestampLabel.textContent = "Application Date: ";

let formattedDate = "Not available";

if (timestamp) {
    const date = new Date(timestamp);

    if (!Number.isNaN(date.getTime())) {
        formattedDate = date.toLocaleString();
    }
}

timestampParagraph.append(
    timestampLabel,
    document.createTextNode(formattedDate)
);

container.appendChild(timestampParagraph);
