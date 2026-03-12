const canvas = document.getElementById('canvas');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const offScreenCanvas = canvas.transferControlToOffscreen();

const worker = new Worker('worker.js');

worker.postMessage({
    canvas: offScreenCanvas,
    width: canvas.width,
    height: canvas.height
}, [offScreenCanvas]);

worker.onerror = (e) => {
    console.error('Worker error:', e);
};

canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    worker.postMessage({
        mouseX: x,
        mouseY: y
    })
})

canvas.addEventListener("mouseleave", () => worker.postMessage({ x: -1000, y: -1000 }));