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

canvas.addEventListener("mouseleave", () => worker.postMessage({ mouseX: -1000, mouseY: -1000 }));

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js")
        .then(reg => console.log("Service worker registered", reg))
        .catch(err => console.error("Service worker registration failed", err));
}