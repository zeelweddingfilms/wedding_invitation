document.addEventListener('DOMContentLoaded', () => {
    // 1. Load data from window.weddingData
    if (window.weddingData) {
        populateDOM(window.weddingData);
        initApp(window.weddingData);
    } else {
        console.error("Error loading data: window.weddingData is not defined");
        initApp({});
    }
});

function populateDOM(data) {
    // Title
    document.title = `Wedding Invitation | ${data.groomName} & ${data.brideName}`;

    // Music
    document.getElementById('weddingMusic').src = data.musicUrl;

    // Entry Names
    document.getElementById('entryNames').textContent = `${data.groomName} & ${data.brideName}`;

    // Hero
    document.getElementById('heroBgImage').src = data.heroBgImage;
    document.getElementById('heroGroomName').textContent = data.groomName;
    document.getElementById('heroBrideName').textContent = data.brideName;
    document.getElementById('heroDate').textContent = data.heroDate;
    document.getElementById('heroLocation').textContent = data.heroLocation;

    // Story
    document.getElementById('groomImage').src = data.groomImage;
    document.getElementById('brideImage').src = data.brideImage;
    document.getElementById('groomNameStory').textContent = data.groomName;
    document.getElementById('brideNameStory').textContent = data.brideName;
    document.getElementById('groomFullName').textContent = data.groomFullName || data.groomName;
    document.getElementById('groomParentsPrefix').textContent = data.groomParentsPrefix;
    document.getElementById('brideFullName').textContent = data.brideFullName || data.brideName;
    document.getElementById('brideParentsPrefix').textContent = data.brideParentsPrefix;

    // Store story text for GSAP to use later
    window.ourStoryText = data.ourStoryText;

    // Events
    const eventsContainer = document.getElementById('eventsContainer');
    if (eventsContainer && data.events) {
        eventsContainer.innerHTML = ''; // Clear container
        data.events.forEach((event, index) => {
            const isLeft = index % 2 === 0;
            let html;

            // Re-order the elements based on isLeft dynamically if on desktop
            // Actually flex-row combined with empty spacer and the order classes are easier to control if we just inject the spacer before or after.
            // Let's refine the HTML string to strictly order them:
            if (isLeft) {
                html = `
                <div class="relative flex flex-col md:flex-row items-center justify-between mb-16 timeline-item">
                    <!-- Text Content (Left) -->
                    <div class="w-full md:w-[45%] text-left md:text-right pl-12 md:pl-0 pr-0 md:pr-12 order-2 md:order-1">
                        <h3 class="font-serif text-3xl text-brown-900 mb-2">${event.title}</h3>
                        <p class="font-sans text-brown-700 text-lg mb-1"><i class="far fa-calendar-alt mr-2 text-brown-800"></i>${event.datetime}</p>
                        <p class="text-brown-800 opacity-80 text-sm"><i class="fas fa-map-marker-alt mr-2 text-brown-800"></i>${event.location}</p>
                        <p class="text-xs text-brown-800 mt-3 uppercase tracking-widest"><i class="fas fa-glass-cheers mr-2"></i>${event.type}</p>
                        ${event.dressCode ? `<p class="text-[10px] text-gold-600 mt-1.5 uppercase tracking-widest font-bold"><i class="fas fa-tshirt mr-2"></i>Dress Code: ${event.dressCode}</p>` : ''}
                    </div>
                    <!-- Timeline Dot -->
                    <div class="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white border-2 border-brown-800 rounded-full z-10 flex items-center justify-center order-1 md:order-2">
                        <div class="w-3 h-3 bg-brown-900 rounded-full shadow-[0_0_10px_rgba(62,39,35,0.4)]"></div>
                    </div>
                    <!-- Empty Spacer (Right) -->
                    <div class="hidden md:block w-full md:w-[45%] order-3"></div>
                </div>`;
            } else {
                html = `
                <div class="relative flex flex-col md:flex-row items-center justify-between mb-16 timeline-item">
                    <!-- Empty Spacer (Left) -->
                    <div class="hidden md:block w-full md:w-[45%] order-1"></div>
                    <!-- Timeline Dot -->
                    <div class="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white border-2 border-brown-800 rounded-full z-10 flex items-center justify-center order-1 md:order-2">
                        <div class="w-3 h-3 bg-brown-900 rounded-full shadow-[0_0_10px_rgba(62,39,35,0.4)]"></div>
                    </div>
                    <!-- Text Content (Right) -->
                    <div class="w-full md:w-[45%] text-left pl-12 md:pl-12 pr-0 order-2 md:order-3">
                        <h3 class="font-serif text-3xl text-brown-900 mb-2">${event.title}</h3>
                        <p class="font-sans text-brown-700 text-lg mb-1"><i class="far fa-calendar-alt mr-2 text-brown-800"></i>${event.datetime}</p>
                        <p class="text-brown-800 opacity-80 text-sm"><i class="fas fa-map-marker-alt mr-2 text-brown-800"></i>${event.location}</p>
                        <p class="text-xs text-brown-800 mt-3 uppercase tracking-widest"><i class="fas fa-glass-cheers mr-2"></i>${event.type}</p>
                        ${event.dressCode ? `<p class="text-[10px] text-gold-600 mt-1.5 uppercase tracking-widest font-bold"><i class="fas fa-tshirt mr-2"></i>Dress Code: ${event.dressCode}</p>` : ''}
                    </div>
                </div>`;
            }
            eventsContainer.insertAdjacentHTML('beforeend', html);
        });
    }

    // Calendar Link
    const calendarBtn = document.getElementById('calendarBtn');
    if (calendarBtn && data.calendarEventUrl) {
        calendarBtn.href = data.calendarEventUrl;
    }

    // Initialize Countdown Timer
    if (data.weddingDateTimestamp) {
        startCountdown(data.weddingDateTimestamp);
        const dateTextEl = document.getElementById('countdownDateText');
        if (dateTextEl && data.heroDate) {
            dateTextEl.textContent = data.heroDate;
        }
    }
    // Venue
    document.getElementById('venueMapIframe').src = data.venueMapIframe;
    document.getElementById('venueName').textContent = data.venueName;



    // Footer
    document.getElementById('footerNames').textContent = `${data.groomName} & ${data.brideName}`;
    document.getElementById('footerHashtag').textContent = data.hashtag;
}

function initApp(data) {
    // ==================== GSAP ANIMATIONS ====================
    gsap.registerPlugin(ScrollTrigger, TextPlugin);

    // --- PARTICLE SYSTEMS ---
    function createParticles() {
        const container = document.body;
        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            const size = Math.random() * 4 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.background = '#d4af37';
            particle.style.borderRadius = '50%';
            particle.style.left = `${Math.random() * 100}vw`;
            particle.style.top = `${Math.random() * 100}vh`;

            container.appendChild(particle);

            gsap.to(particle, {
                y: -100 - Math.random() * 200,
                x: Math.random() * 50 - 25,
                opacity: Math.random() * 0.5 + 0.2,
                duration: Math.random() * 5 + 5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: Math.random() * 5
            });
        }
    }

    // --- ENTRY SEQUENCE ---
    const openBtn = document.getElementById('openBtn');
    const curtainLayer = document.getElementById('curtainLayer');
    const mainContent = document.getElementById('mainContent');
    const audio = document.getElementById('weddingMusic');
    const musicControl = document.getElementById('musicControl');
    const musicIcon = document.getElementById('musicIcon');
    let isPlaying = false;

    // Intro Animation for Button
    gsap.to(".entry-text", {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        delay: 0.5
    });

    // Open Interaction
    openBtn.addEventListener('click', () => {
        // 1. Play Music
        audio.volume = 0.5;
        audio.play().then(() => {
            isPlaying = true;
            musicControl.classList.remove('hidden');
        }).catch(e => console.log("Audio play failed", e));

        // Fade out entry screen and reveal main content immediately
        curtainLayer.style.opacity = '0';
        document.body.classList.remove('overflow-hidden');
        setTimeout(() => {
            curtainLayer.style.display = 'none';
        }, 1000);

        gsap.to("#mainContent", {
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.5,
            ease: "power2.out"
        });

        // Start ambient effects
        createParticles();
        runHeroAnimations();
    });

    // Music Toggle
    musicControl.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            musicIcon.classList.remove('fa-music');
            musicIcon.classList.add('fa-volume-mute');
            musicControl.classList.remove('animate-pulse');
        } else {
            audio.play();
            musicIcon.classList.add('fa-music');
            musicIcon.classList.remove('fa-volume-mute');
            musicControl.classList.add('animate-pulse');
        }
        isPlaying = !isPlaying;
    });

    // --- SCROLL ANIMATIONS ---
    function runHeroAnimations() {
        gsap.to(".gsap-hero-reveal", {
            y: 0,
            opacity: 1,
            stagger: 0.2,
            duration: 1.5,
            ease: "power3.out",
            delay: 0.5
        });

        gsap.to(".parallax-bg", {
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom top",
                scrub: true
            },
            y: 200,
            scale: 1
        });
    }

    gsap.to(".section-title", {
        scrollTrigger: { trigger: ".section-title", start: "top 80%" },
        opacity: 1, y: 0, duration: 1
    });

    gsap.to(".couple-card", {
        scrollTrigger: { trigger: ".couple-card", start: "top 75%" },
        x: 0, opacity: 1, stagger: 0.3, duration: 1, ease: "back.out(1.7)"
    });

    gsap.from(".timeline-line", {
        scrollTrigger: {
            trigger: ".timeline-item",
            start: "top 70%",
            end: "bottom 20%",
            scrub: 1
        },
        scaleY: 0,
        transformOrigin: "top center",
        ease: "none"
    });

    gsap.utils.toArray(".timeline-item").forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 85%"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            delay: i * 0.1
        });
    });

    gsap.utils.toArray(".venue-card").forEach((card) => {
        gsap.to(card, {
            scrollTrigger: { trigger: card, start: "top 85%" },
            y: 0, opacity: 1, duration: 1, ease: "power2.out"
        });
    });

    gsap.utils.toArray(".countdown-item").forEach((item, i) => {
        gsap.to(item, {
            scrollTrigger: { trigger: "#countdownContainer", start: "top 90%" },
            y: 0, opacity: 1, duration: 0.8, delay: i * 0.15, ease: "back.out(1.5)"
        });
    });


}

function startCountdown(targetDateStr) {
    const targetDate = new Date(targetDateStr).getTime();
    
    function update() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            const container = document.getElementById("countdownContainer");
            if(container) container.innerHTML = "<div class='text-gold-400 font-script text-5xl'>The Big Day is Here!</div>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const dEl = document.getElementById("cdDays");
        const hEl = document.getElementById("cdHours");
        const mEl = document.getElementById("cdMinutes");
        const sEl = document.getElementById("cdSeconds");

        if (dEl) dEl.textContent = days.toString().padStart(2, '0');
        if (hEl) hEl.textContent = hours.toString().padStart(2, '0');
        if (mEl) mEl.textContent = minutes.toString().padStart(2, '0');
        if (sEl) sEl.textContent = seconds.toString().padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
}
