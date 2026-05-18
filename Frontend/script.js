// Select Elements
const uploadInput = document.getElementById("resumeInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const uploadText = document.getElementById("uploadText");
const uploadSubText = document.getElementById("uploadSubText");

// Store Selected File
let selectedFile = null;

// File Upload Handling
uploadInput.addEventListener("change", (e) => {

    const file = e.target.files[0];

    if (!file) return;

    // Check PDF
    if (file.type !== "application/pdf") {
        alert("Please upload a PDF file.");
        uploadInput.value = "";
        return;
    }

    // Check Size (5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert("File size should be less than 5MB.");
        uploadInput.value = "";
        return;
    }

    selectedFile = file;

    // Update UI
    uploadText.textContent = file.name;

    uploadSubText.textContent =
        `${(file.size / 1024 / 1024).toFixed(2)} MB`;

});

// Analyze Button Click
analyzeBtn.addEventListener("click", () => {

    if (!selectedFile) {
        alert("Please upload a resume first.");
        return;
    }

    // Loading State
    analyzeBtn.disabled = true;

    analyzeBtn.textContent = "Analyzing...";

    // Fake Delay (Frontend Testing)
    setTimeout(() => {

        analyzeBtn.disabled = false;

        analyzeBtn.textContent = "Analyze Resume";

        alert("Resume analyzed successfully!");

    }, 2000);

});