function nextSlide(id) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(s => s.style.display = 'none');
    
    // Show target section
    const target = document.getElementById(id);
    target.style.display = 'flex';
}

// Slide 1 Logic: Growing Yes Button
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
let yesScale = 1;

noBtn.addEventListener('click', () => {
    yesScale += 1.5; // Scale up speed
    yesBtn.style.transform = `scale(${yesScale})`;
    
    // If it gets too big, it covers everything
    if(yesScale > 15) {
        nextSlide('slide2');
    }
});

// Slide 4: Kiss Logic
const slider = document.getElementById('kissSlider');
const girl = document.querySelector('.girl');
const kissEmoji = document.getElementById('kissEmoji');
const afterKissBtn = document.getElementById('afterKissBtn');

slider.addEventListener('input', function() {
    let val = this.value;
    girl.style.transform = `translateX(${val * 1.5}px)`;
    
    if(val > 90) {
        slider.style.display = 'none';
        document.querySelector('.boy').style.display = 'none';
        girl.style.display = 'none';
        kissEmoji.style.display = 'block';
        afterKissBtn.style.display = 'block';
    }
});

// Background Stars
function createStars() {
    const star = document.createElement('div');
    star.innerHTML = '❤️';
    star.style.position = 'fixed';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top = '-20px';
    star.style.fontSize = Math.random() * 10 + 10 + 'px';
    star.style.color = '#ff4d6d';
    star.style.opacity = Math.random();
    document.body.appendChild(star);

    const anim = star.animate([
        { top: '-20px' },
        { top: '110vh' }
    ], { duration: Math.random() * 3000 + 5000 });

    anim.onfinish = () => star.remove();
}
setInterval(createStars, 200);
