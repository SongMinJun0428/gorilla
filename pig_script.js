// Scroll reveal animation
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);

// Smooth scroll to ritual section
function scrollToRitual() {
    document.getElementById('ritual').scrollIntoView({ behavior: 'smooth' });
}

// Sacred Ritual Logic
let respectCount = 0;
function performRitual() {
    const btn = document.getElementById('sacred-button');
    const status = document.getElementById('ritual-status');
    
    respectCount++;
    
    // Visual feedback
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => btn.style.transform = 'scale(1)', 100);
    
    // Status message based on count
    let message = "";
    if (respectCount === 1) message = "최가람님의 핑크빛 축복이 전달되었습니다.";
    else if (respectCount === 5) message = "황금 진흙의 기운이 당신을 감쌉니다.";
    else if (respectCount === 10) message = "최가람님이 당신을 위해 꿀꿀거립니다!";
    else if (respectCount === 20) message = "당신은 진정한 최가람의 핑크 전사입니다.";
    else if (respectCount > 50) message = "꿀꿀... 꿀! (최고의 찬사)";
    
    if (message) {
        status.style.opacity = 0;
        setTimeout(() => {
            status.innerText = message;
            status.style.opacity = 1;
        }, 200);
    }

    // Shake effect
    document.body.style.animation = 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both';
    setTimeout(() => document.body.style.animation = '', 500);

    // Create floating emojis
    createFloatingEmoji('🐷');
    createFloatingEmoji('🐽');
    createFloatingEmoji('🌽');
}

function createFloatingEmoji(emoji) {
    const el = document.createElement('div');
    el.innerText = emoji;
    el.style.position = 'fixed';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.bottom = '0';
    el.style.fontSize = '2rem';
    el.style.zIndex = '1000';
    el.style.pointerEvents = 'none';
    el.style.transition = 'all 2s ease-out';
    
    document.body.appendChild(el);
    
    setTimeout(() => {
        el.style.transform = `translateY(-100vh) rotate(${Math.random() * 360}deg)`;
        el.style.opacity = '0';
    }, 100);
    
    setTimeout(() => el.remove(), 2100);
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.innerHTML = `
@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
  40%, 60% { transform: translate3d(4px, 0, 0); }
}
#ritual-status { transition: opacity 0.3s ease; color: #ffb7c5; }
`;
document.head.appendChild(style);

reveal();
