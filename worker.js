
const COUNT = 2000;

let mouseX = -1000;
let mouseY = -1000;
const particles = [];

self.onmessage = (e) => {
    if (e.data.mouseX !== undefined && e.data.mouseY !== undefined) {
        mouseX = e.data.mouseX;
        mouseY = e.data.mouseY;
        return;
    }

    const canvas = e.data.canvas;
    const width = e.data.width;
    const height = e.data.height;

    const ctx = canvas.getContext('2d');

    for (let i=0; i<COUNT; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: 0,
            vy: 0,
            size: 1 + Math.random() * 2,
            color: `hsl(${Math.random()*360}, 100%, 50%)`
        })
    }

    function draw() {
        ctx.fillStyle = "rgba(0,0,0,0.25)";
        ctx.fillRect(0, 0, width, height);

        particles.forEach((p) => {
            const dx = mouseX - p.x;
            const dy = mouseY - p.y;

            const dist = Math.hypot(dx, dy);

            if (dist < 300) {
                const force = (300 - dist) * 0.01;

                p.vx += dx / dist * force;
                p.vy += dy / dist * force;
            }

            //friction
            p.vx *= 0.98;
            p.vy *= 0.98;

            // update position
            p.x += p.vx;
            p.y += p.vy;

            // wrap around edges
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            // draw particle
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
            ctx.fill();
        })

        requestAnimationFrame(draw);
    }

    draw();
}