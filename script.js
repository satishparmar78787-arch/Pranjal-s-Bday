// =========================
// Video: tap to toggle sound
// =========================
(function () {
    const wrap = document.getElementById("videoWrap");
    const vid = document.getElementById("memoryVideo");

    if (wrap && vid) {
        wrap.addEventListener("click", function () {
            vid.muted = !vid.muted;

            if (!vid.muted) {
                vid.play();
            }
        });
    }
})();


// =========================
// Background Music
// =========================
(function () {

    const audio = document.getElementById("bgMusic");
    const btn = document.getElementById("musicToggle");

    audio.volume = 1;

    // Try autoplay
    window.addEventListener("load", function () {

        audio.play().then(() => {

            btn.textContent = "🔊 Music";

        }).catch(() => {

            console.log("Autoplay blocked by browser");
            btn.textContent = "▶ Play Music";

        });

    });

    // Toggle button
    btn.addEventListener("click", function () {

        if (audio.paused) {

            audio.play();
            btn.textContent = "🔊 Music";

        } else {

            audio.pause();
            btn.textContent = "🔇 Music";

        }

    });

})();


// =========================
// Confetti Animation
// =========================
(function () {

    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");

    let w, h;

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    const colors = [
        "#FF6B6B",
        "#FFC93C",
        "#4ECDC4",
        "#6C5CE7"
    ];

    let particles = [];

    function spawn(count) {

        for (let i = 0; i < count; i++) {

            particles.push({

                x: Math.random() * w,
                y: -20 - Math.random() * h * 0.5,

                size: 6 + Math.random() * 6,

                color: colors[Math.floor(Math.random() * colors.length)],

                speedY: 2 + Math.random() * 3,
                speedX: (Math.random() - 0.5) * 2,

                rotation: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 8,

                shape: Math.random() > 0.5 ? "rect" : "circle"

            });

        }

    }

    spawn(120);

    let frame = 0;

    function animate() {

        frame++;

        ctx.clearRect(0, 0, w, h);

        particles.forEach(function (p) {

            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotSpeed;

            ctx.save();

            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);

            ctx.fillStyle = p.color;

            if (p.shape === "rect") {

                ctx.fillRect(
                    -p.size / 2,
                    -p.size / 4,
                    p.size,
                    p.size / 2
                );

            } else {

                ctx.beginPath();
                ctx.arc(
                    0,
                    0,
                    p.size / 2,
                    0,
                    Math.PI * 2
                );
                ctx.fill();

            }

            ctx.restore();

        });

        particles = particles.filter(function (p) {
            return p.y < h + 30;
        });

        if (frame < 260 && frame % 40 === 0) {
            spawn(30);
        }

        if (particles.length > 0) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, w, h);
        }

    }

    animate();

})();