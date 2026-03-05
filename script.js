const slides = document.querySelectorAll('.slide');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const dotsContainer = document.querySelector('.dots');
let current = 0;
// 生成小圆点
slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) 
        dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
    
});
const dots = document.querySelectorAll('.dot');
// 更新显示
function update() {
    slides.forEach((s, i) => {
        s.classList.toggle('active', i === current);
    });
    dots.forEach((d, i) => {
        d.classList.toggle('active', i === current);
    })
}
// 跳到第n张
function goTo(n) {
    current = (n + slides.length) % slides.length;
    update();
}

// 下一张
function nextSlide() {
    goTo(current + 1);
}
// 上一张
function prevSlide() {
    goTo(current - 1);
}

prev.addEventListener('click', prevSlide);
next.addEventListener('click', nextSlide);

// 自动播放
setInterval(nextSlide, 3000); 
