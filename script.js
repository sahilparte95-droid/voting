// Scroll animation
document.addEventListener("scroll", () => {
    document.querySelectorAll(".fade").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});

// FAQ toggle
function toggleFAQ(item) {
    const p = item.querySelector("p");
    p.style.display = p.style.display === "block" ? "none" : "block";
}

// Language switch
function changeLanguage(lang) {
    const heroTitle = document.getElementById("heroTitle");
    const heroText = document.getElementById("heroText");

    if (!heroTitle || !heroText) return;

    if (lang === "hi") {
        heroTitle.innerText = "आपका वोट, आपकी आवाज़, आपकी शक्ति";
        heroText.innerText = "मतदाता जागरूकता लोकतंत्र को मज़बूत बनाती है।";
    } else {
        heroTitle.innerText = "Your Vote. Your Voice. Your Power.";
        heroText.innerText =
            "Electoral literacy empowers citizens to make informed democratic decisions.";
    }
}
