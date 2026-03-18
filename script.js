let images = [];
for (let i = 1; i <= 18; i++) {
    images.push(`img/photo${i}.jpg`);
}

let index = 0;

function startShow() {
    document.getElementById("intro").style.display = "none";
    document.getElementById("main").classList.remove("hidden");

    document.getElementById("bgMusic").play();

    typeMessage();
    startSlideshow();
    startConfetti();
}

// 🎬 Slideshow
function startSlideshow() {
    setInterval(() => {
        index = (index + 1) % images.length;
        document.getElementById("slide").src = images[index];
    }, 2000);
}

// ⌨️ Typing effect
let text = "Happy Birthday to Kaknika P'oun Srey b 🎂❤️ Wish you all the best !!!";
let i = 0;

function typeMessage() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeMessage, 50);
    }
}

// 🎉 Confetti
function startConfetti() {
    for (let i = 0; i < 100; i++) {
        let confetti = document.createElement("div");
        confetti.classList.add("confetti");
        document.body.appendChild(confetti);

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";
    }
}