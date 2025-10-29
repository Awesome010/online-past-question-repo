let uploadCount = 0;

document.getElementById("uploadForm").addEventListener("submit", function (e) {
    e.preventDefault();
    uploadCount++;
    document.getElementById("uploadCount").innerText = uploadCount;
    alert("Past Question uploaded successfully!");
    this.reset();
});