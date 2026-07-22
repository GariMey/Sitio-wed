// Simple live countdown starting from the values shown in the design (102d 03h 38m 43s)
let total = ((102 * 24 + 3) * 60 + 38) * 60 + 43;
const d = document.getElementById('days');
const h = document.getElementById('hours');
const m = document.getElementById('mins');
const s = document.getElementById('secs');

function pad(n) {
    return n.toString().padStart(2, '0');
}

function render() {
    let t = total;
    const days = Math.floor(t / 86400);
    t -= days * 86400;
    const hrs = Math.floor(t / 3600);
    t -= hrs * 3600;
    const mins = Math.floor(t / 60);
    t -= mins * 60;
    const secs = t;

    d.textContent = days;
    h.textContent = pad(hrs);
    m.textContent = pad(mins);
    s.textContent = pad(secs);
}

render();
setInterval(() => {
    if (total > 0) {
        total--;
        render();
    }
}, 1000);