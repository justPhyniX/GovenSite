// Bottom Clock
const clock = document.getElementById("clock");

    function updateClock() {
        clock.textContent = new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        }).format(new Date());
    }

    updateClock();
    setInterval(updateClock, 1000);

//Snow bg during winter months
const month = new Date().getMonth();
if([11, 0, 1].includes(month) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const styles = document.createElement("style");
    styles.textContent = `
        #snow-layer {
            position: fixed;
            inset: 0;
            z-index: 0;
            overflow: hidden;
            pointer-events: none;
        }

        .snowflake {
            position: absolute;
            top: 0;
            background: #fff;
            animation: snow-drift linear infinite;
            will-change: transform;
        }

        @keyframes snow-drift {
            0%   { transform: translate3d(0, -10vh, 0); }
            25%  { transform: translate3d(var(--drift), 15vh, 0); }
            50%  { transform: translate3d(0, 45vh, 0); }
            75%  { transform: translate3d(calc(var(--drift) * -1), 80vh, 0); }
            100% { transform: translate3d(0, 110vh, 0); }
        }
    `;
    document.head.append(styles);

    const snowLayer = document.createElement("div");
    snowLayer.id = "snow-layer";
    snowLayer.setAttribute("aria-hidden", "true");
    document.body.append(snowLayer);

    for(let i=0; i<150; i++) {
        const flake = document.createElement("span");
        const duration = 6 + Math.random() * 50;

        flake.className = "snowflake";
        flake.style.left = `${Math.random() * 100}vw`;
        flake.style.width = `${2 + Math.random() * 3}px`;
        flake.style.height = `${2 + Math.random() * 3}px`;
        flake.style.opacity = `${0.4 + Math.random() * 0.6}`;
        flake.style.setProperty("--drift", `${Math.random() * 400 - 200}px`);
        flake.style.animationDuration = `${duration}s`;
        flake.style.animationDelay = `${-Math.random() * duration}s`;

        snowLayer.append(flake);
    }
}