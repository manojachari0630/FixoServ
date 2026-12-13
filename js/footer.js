async function loadFooter() {
    const footerContainer = document.getElementById("footer");

    if (!footerContainer) return;

    try {
        const response = await fetch("/components/footer.html");

        if (!response.ok) {
            throw new Error("Failed to load footer.html");
        }

        const footerHTML = await response.text();

        footerContainer.innerHTML = footerHTML;

    } catch (error) {
        console.error("FixoServ Footer Error:", error);
    }
}

window.footerReady = loadFooter();