const statusEl = document.getElementById('status');
const responseEl = document.getElementById('response');
const checkBtn = document.getElementById('check-btn');

// nginx proxies /api/* to the Laravel backend container
async function checkBackend() {
    statusEl.className = 'status status--pending';
    statusEl.textContent = 'Checking…';
    responseEl.hidden = true;

    try {
        const res = await fetch('/api/health');
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        statusEl.className = 'status status--ok';
        statusEl.textContent = `Backend is up (${data.service})`;
        responseEl.textContent = JSON.stringify(data, null, 2);
        responseEl.hidden = false;
    } catch (err) {
        statusEl.className = 'status status--error';
        statusEl.textContent = `Backend unreachable: ${err.message}`;
    }
}

checkBtn.addEventListener('click', checkBackend);
checkBackend();
