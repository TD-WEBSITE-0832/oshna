document.addEventListener('DOMContentLoaded', () => {
    // 1. O'ZGARUVCHILARNI ANIQLASH
    const unlockBtn = document.getElementById('unlockBtn');
    const introScreen = document.getElementById('introScreen');
    const mainContent = document.getElementById('mainContent');
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const scrollDownBtn = document.getElementById('scrollDownBtn');

    // 2. VAQT (TIMER) TIZIMI - Iyun emas, June deb yozilishi shart!
    const weddingDate = new Date("June 10, 2026 18:00:00").getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const gap = weddingDate - now;

        if (gap <= 0) {
            document.querySelectorAll('.time-box span').forEach(s => s.innerText = "00");
            return;
        }

        const d = Math.floor(gap / (1000 * 60 * 60 * 24));
        const h = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((gap % (1000 * 60)) / 1000);

        if (document.getElementById('days')) {
            document.getElementById('days').innerText = d.toString().padStart(2, '0');
            document.getElementById('hours').innerText = h.toString().padStart(2, '0');
            document.getElementById('minutes').innerText = m.toString().padStart(2, '0');
            document.getElementById('seconds').innerText = s.toString().padStart(2, '0');
        }
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // 3. MUSIQA VA QULFNI OCHISH
    let isMusicPlaying = false;

    unlockBtn.addEventListener('click', () => {
        unlockBtn.innerHTML = '<i class="fas fa-unlock"></i>';
        
        setTimeout(() => {
            introScreen.classList.add('slide-up');
            mainContent.classList.remove('hidden');

            // Musiqani pleyerga yuklash va qo'yish
            bgMusic.play().then(() => {
                isMusicPlaying = true;
                musicToggle.classList.add('playing');
            }).catch(e => console.log("Musiqa ijro etilmadi. Sabab: Brauzer cheklovi"));

            setTimeout(() => {
                introScreen.style.display = 'none';
            }, 800);
        }, 300);
    });

    // Musiqa tugmasi
    musicToggle.addEventListener('click', () => {
        if (isMusicPlaying) {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
        } else {
            bgMusic.play();
            musicToggle.classList.add('playing');
        }
        isMusicPlaying = !isMusicPlaying;
    });

    // 4. PASTGA SURISH TUGMASI
    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', () => {
            document.getElementById('messageSection').scrollIntoView({ behavior: 'smooth' });
        });
    }
});

// 5. TILLARNI ALMASHTIRISH (Global funksiya)
function changeLang(lang, btn) {
    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    localStorage.setItem('selectedLang', lang);
}

// 6. KARTA RAQAMINI NUSXALASH
function copyCardNumber() {
    const cardNumber = document.getElementById('cardNumber').innerText;
    navigator.clipboard.writeText(cardNumber).then(() => {
        alert("Karta raqami nusxalandi!");
    });
}