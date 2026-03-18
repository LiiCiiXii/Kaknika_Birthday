// 📸 Load images
let images = [];
for(let i=1;i<=18;i++){images.push(`img/photo${i}.jpg`);}
let index = 0;

// 🎁 Show popup when click Start
function showGift(){
    let popup = document.getElementById("giftPopup");
    if(popup) popup.classList.add("show");
}

// ▶️ Start slideshow after clicking Continue
function startShow(){
    // Hide popup
    let popup = document.getElementById("giftPopup");
    if(popup) popup.classList.remove("show");

    // Hide intro, show main
    document.getElementById("intro").style.display = "none";
    document.getElementById("main").classList.remove("hidden");

    // Play music
    let music = document.getElementById("bgMusic");
    if(music){music.play().catch(()=>console.log("Autoplay blocked"));}

    // Start typing + slideshow + confetti
    typeMessage();
    startSlideshow();
    startConfetti();
}

// 🖼️ Slideshow
function startSlideshow(){
    setInterval(()=>{
        index=(index+1)%images.length;
        let slide = document.getElementById("slide");
        if(slide) slide.src=images[index];
    },2000);
}

// ⌨️ Typing
let text="Happy Birthday P'oun Srey! 🎂❤️ Wish you all the best!!";
let i=0;
function typeMessage(){
    let el=document.getElementById("typing");
    if(!el) return;
    if(i<text.length){
        el.innerHTML+=text.charAt(i);
        i++;
        setTimeout(typeMessage,50);
    }
}

// 🎉 Confetti
function startConfetti(){
    for(let i=0;i<80;i++){
        let c=document.createElement("div");
        c.classList.add("confetti");
        document.body.appendChild(c);
        c.style.left=Math.random()*100+"vw";
        c.style.animationDuration=(Math.random()*3+2)+"s";
    }
}