
var swiper = new Swiper(".mySwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    loop: true, 
    autoplay: {
        delay: 2000, 
        disableOnInteraction: false, 
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});


const startDate = new Date("2025-11-20T00:00:00").getTime();

function updateTimer() {
    const now = new Date().getTime();
    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000); 

    if(difference < 0) {
        document.getElementById("timer").innerHTML = "Aguardando o início...";
        return;
    }

    document.getElementById("timer").innerHTML = 
        `${days} dias, ${hours}h ${minutes}m ${seconds}s`;
}

setInterval(updateTimer, 1000);
updateTimer();


function createHeart() {
    const heart = document.createElement('div');
    heart.style.position = 'fixed';
    heart.style.zIndex = '0';
    heart.style.pointerEvents = 'none';
    
    heart.innerHTML = Math.random() > 0.5 ? '💜' : '✨';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '-50px';
    heart.style.fontSize = Math.random() * 15 + 10 + 'px';
    heart.style.opacity = Math.random() * 0.7 + 0.3;
    
    const duration = Math.random() * 4000 + 3000;
    
    heart.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: duration,
        easing: 'linear',
        iterations: 1
    }).onfinish = () => heart.remove();

    document.getElementById('hearts-container').appendChild(heart);
}

setInterval(createHeart, 500);