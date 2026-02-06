function showMessage() {
    alert("An informed voter is democracy’s strength!");
}

// Quiz
function checkAnswer(correct) {
    document.getElementById("quizResult").innerText =
        correct ? "✅ Correct Answer!" : "❌ Try again!";
}

// FAQ
function toggleFAQ(item) {
    const p = item.querySelector("p");
    p.style.display = p.style.display === "block" ? "none" : "block";
}

// Scroll animation
const fades = document.querySelectorAll(".fade");
window.addEventListener("scroll", () => {
    fades.forEach(el => {
        const pos = el.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});

// Language
function changeLanguage(lang) {
    if (lang === "hi") {
        document.getElementById("heroTitle").innerText =
            "आपका वोट, आपकी आवाज़, आपकी शक्ति";
        document.getElementById("heroText").innerText =
            "मतदाता जागरूकता लोकतंत्र को मज़बूत बनाती है।";
    } else {
        document.getElementById("heroTitle").innerText =
            "Your Vote. Your Voice. Your Power.";
        document.getElementById("heroText").innerText =
            "Electoral literacy empowers citizens to make informed democratic decisions.";
    }
}
