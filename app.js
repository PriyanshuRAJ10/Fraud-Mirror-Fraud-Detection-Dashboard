/* ============================================
   FRAUD MIRROR – Application Logic
   ============================================ */

// ---- DATA ----
const FRAUD_CATEGORIES = [
    { name: 'Card Not Present', count: 142, total: 342, color: '#6366f1', icon: '💳' },
    { name: 'Account Takeover', count: 78, total: 342, color: '#a855f7', icon: '🔓' },
    { name: 'Identity Theft', count: 54, total: 342, color: '#3b82f6', icon: '🪪' },
    { name: 'Wire Fraud', count: 38, total: 342, color: '#06b6d4', icon: '💸' },
    { name: 'Phishing', count: 30, total: 342, color: '#f43f5e', icon: '🎣' },
];

const ALERTS_DATA = [
    { severity: 'critical', title: 'Unusual velocity: 47 transactions in 2 min', desc: 'Account #8291 triggered rapid-fire transactions from IP 198.51.x.x — pattern matches known botnet.', tag: 'Critical', time: '2 min ago', source: 'Velocity Engine' },
    { severity: 'critical', title: 'High-value wire to sanctioned region', desc: '$84,500 wire transfer initiated to flagged jurisdiction. Immediate review required.', tag: 'Critical', time: '8 min ago', source: 'AML Monitor' },
    { severity: 'high', title: 'Credential stuffing attempt detected', desc: '312 failed login attempts across 89 accounts from rotating proxy IPs.', tag: 'High', time: '14 min ago', source: 'Auth Shield' },
    { severity: 'high', title: 'Card testing pattern identified', desc: 'Multiple small-value transactions ($0.50-$1.00) across 23 cards in sequence.', tag: 'High', time: '22 min ago', source: 'Pattern Engine' },
    { severity: 'medium', title: 'Anomalous geo-location shift', desc: 'User logged in from Lagos, Nigeria — 12 min after session in London, UK.', tag: 'Medium', time: '35 min ago', source: 'Geo Analyzer' },
    { severity: 'medium', title: 'Dormant account reactivation', desc: 'Account #4517 inactive for 14 months, now initiating $12,300 transfer.', tag: 'Medium', time: '1 hr ago', source: 'Behavior AI' },
    { severity: 'low', title: 'New device fingerprint registered', desc: 'Account #7723 login from unrecognized device with VPN detected.', tag: 'Low', time: '1 hr ago', source: 'Device Intel' },
];

const TRANSACTIONS_DATA = [
    { id: 'TXN-2026-8A91F', amount: '$12,450.00', risk: 87, status: 'flagged', time: '2 min ago' },
    { id: 'TXN-2026-7B3E2', amount: '$84,500.00', risk: 94, status: 'blocked', time: '8 min ago' },
    { id: 'TXN-2026-6C4D1', amount: '$3,200.50', risk: 72, status: 'reviewing', time: '15 min ago' },
    { id: 'TXN-2026-5D9A7', amount: '$950.00', risk: 45, status: 'reviewing', time: '28 min ago' },
    { id: 'TXN-2026-4E2B8', amount: '$27,800.00', risk: 91, status: 'flagged', time: '34 min ago' },
    { id: 'TXN-2026-3F1C6', amount: '$180.25', risk: 23, status: 'cleared', time: '42 min ago' },
    { id: 'TXN-2026-2G8D3', amount: '$5,670.00', risk: 68, status: 'reviewing', time: '55 min ago' },
    { id: 'TXN-2026-1H5E9', amount: '$41,200.00', risk: 88, status: 'flagged', time: '1 hr ago' },
];

const GEO_HOTSPOTS = [
    { name: 'New York', x: 0.28, y: 0.38, intensity: 0.9, count: 89 },
    { name: 'London', x: 0.48, y: 0.30, intensity: 0.75, count: 64 },
    { name: 'Lagos', x: 0.47, y: 0.58, intensity: 0.6, count: 42 },
    { name: 'Mumbai', x: 0.67, y: 0.50, intensity: 0.55, count: 38 },
    { name: 'São Paulo', x: 0.34, y: 0.68, intensity: 0.45, count: 31 },
    { name: 'Shanghai', x: 0.78, y: 0.40, intensity: 0.5, count: 35 },
    { name: 'Moscow', x: 0.58, y: 0.28, intensity: 0.35, count: 24 },
];

const TREND_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TREND_TRANSACTIONS = [3200, 4100, 3800, 4500, 4200, 2800, 3600];
const TREND_FRAUD = [32, 48, 41, 67, 52, 28, 45];

// ---- UTILITY ----
function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

// ---- SIDEBAR NAV ----
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        item.classList.add('active');
    });
});

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });
}

// ---- POPULATE FRAUD CATEGORIES ----
function renderCategories() {
    const container = document.getElementById('category-list');
    if (!container) return;
    container.innerHTML = FRAUD_CATEGORIES.map(cat => `
        <div class="category-item">
            <div class="category-icon" style="background:${cat.color}18;">${cat.icon}</div>
            <div class="category-info">
                <div class="category-name">
                    <span>${cat.name}</span>
                    <span class="category-count">${cat.count}</span>
                </div>
                <div class="category-bar">
                    <div class="category-bar-fill" style="width:${(cat.count / cat.total * 100).toFixed(0)}%;background:${cat.color};" data-width="${(cat.count / cat.total * 100).toFixed(0)}"></div>
                </div>
            </div>
        </div>
    `).join('');

    // Animate bars
    setTimeout(() => {
        container.querySelectorAll('.category-bar-fill').forEach(bar => {
            bar.style.width = bar.dataset.width + '%';
        });
    }, 100);
}

// ---- POPULATE ALERTS ----
function renderAlerts() {
    const container = document.getElementById('alerts-list');
    if (!container) return;
    container.innerHTML = ALERTS_DATA.map(alert => `
        <div class="alert-item">
            <div class="alert-severity ${alert.severity}"></div>
            <div class="alert-content">
                <div class="alert-title">${alert.title}</div>
                <div class="alert-desc">${alert.desc}</div>
                <div class="alert-meta">
                    <span class="alert-tag ${alert.severity}">${alert.tag}</span>
                    <span>${alert.time}</span>
                    <span>${alert.source}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ---- POPULATE TRANSACTIONS TABLE ----
function renderTransactions() {
    const tbody = document.getElementById('transactions-tbody');
    if (!tbody) return;
    tbody.innerHTML = TRANSACTIONS_DATA.map(tx => {
        const riskLevel = tx.risk >= 75 ? 'high' : tx.risk >= 40 ? 'medium' : 'low';
        return `
            <tr>
                <td><span class="tx-id">${tx.id}</span></td>
                <td><span class="tx-amount">${tx.amount}</span></td>
                <td>
                    <span class="risk-badge ${riskLevel}">
                        <span class="risk-dot"></span>
                        ${tx.risk}
                    </span>
                </td>
                <td><span class="status-badge ${tx.status}">${tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}</span></td>
                <td><span class="tx-time">${tx.time}</span></td>
            </tr>
        `;
    }).join('');
}

// ---- CANVAS CHARTS ----

// Fraud Trend Line Chart
function drawFraudTrendChart() {
    const canvas = document.getElementById('fraudTrendChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    const W = rect.width;
    const H = rect.height;

    ctx.clearRect(0, 0, W, H);

    const padding = { top: 20, right: 20, bottom: 40, left: 55 };
    const chartW = W - padding.left - padding.right;
    const chartH = H - padding.top - padding.bottom;

    const maxTx = Math.max(...TREND_TRANSACTIONS) * 1.15;
    const maxFraud = Math.max(...TREND_FRAUD) * 1.15;

    // Grid lines
    ctx.strokeStyle = 'rgba(99,102,241,0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = padding.top + (chartH / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(W - padding.right, y);
        ctx.stroke();

        // Y-axis labels (left - transactions)
        ctx.fillStyle = '#565872';
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'right';
        const val = Math.round(maxTx - (maxTx / 4) * i);
        ctx.fillText(val.toLocaleString(), padding.left - 10, y + 4);
    }

    // X-axis labels
    ctx.textAlign = 'center';
    ctx.fillStyle = '#565872';
    TREND_LABELS.forEach((label, i) => {
        const x = padding.left + (chartW / (TREND_LABELS.length - 1)) * i;
        ctx.fillText(label, x, H - 10);
    });

    // Transaction area + line
    const txPoints = TREND_TRANSACTIONS.map((v, i) => ({
        x: padding.left + (chartW / (TREND_TRANSACTIONS.length - 1)) * i,
        y: padding.top + chartH - (v / maxTx) * chartH,
    }));

    // Area fill
    const gradient = ctx.createLinearGradient(0, padding.top, 0, H - padding.bottom);
    gradient.addColorStop(0, 'rgba(59,130,246,0.18)');
    gradient.addColorStop(1, 'rgba(59,130,246,0.01)');

    ctx.beginPath();
    ctx.moveTo(txPoints[0].x, H - padding.bottom);
    drawSmoothCurve(ctx, txPoints);
    ctx.lineTo(txPoints[txPoints.length - 1].x, H - padding.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line
    ctx.beginPath();
    drawSmoothCurve(ctx, txPoints);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Dots
    txPoints.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#3b82f6';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = '#0a0b14';
        ctx.fill();
    });

    // Fraud line
    const fraudPoints = TREND_FRAUD.map((v, i) => ({
        x: padding.left + (chartW / (TREND_FRAUD.length - 1)) * i,
        y: padding.top + chartH - (v / maxFraud) * chartH,
    }));

    // Fraud area
    const gradientRed = ctx.createLinearGradient(0, padding.top, 0, H - padding.bottom);
    gradientRed.addColorStop(0, 'rgba(239,68,68,0.12)');
    gradientRed.addColorStop(1, 'rgba(239,68,68,0.01)');

    ctx.beginPath();
    ctx.moveTo(fraudPoints[0].x, H - padding.bottom);
    drawSmoothCurve(ctx, fraudPoints);
    ctx.lineTo(fraudPoints[fraudPoints.length - 1].x, H - padding.bottom);
    ctx.closePath();
    ctx.fillStyle = gradientRed;
    ctx.fill();

    ctx.beginPath();
    drawSmoothCurve(ctx, fraudPoints);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    fraudPoints.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = '#0a0b14';
        ctx.fill();
    });
}

function drawSmoothCurve(ctx, points) {
    if (points.length < 2) return;
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 0; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
    }
    ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
}

// Risk Score Distribution (Donut Chart)
function drawRiskScoreChart() {
    const canvas = document.getElementById('riskScoreChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    const W = rect.width;
    const H = rect.height;

    ctx.clearRect(0, 0, W, H);

    const cx = W / 2;
    const cy = H / 2 - 10;
    const outerR = Math.min(W, H) * 0.36;
    const innerR = outerR * 0.62;

    const data = [
        { label: 'Low (0-30)', value: 2104, color: '#10b981' },
        { label: 'Medium (31-60)', value: 892, color: '#f59e0b' },
        { label: 'High (61-80)', value: 431, color: '#f43f5e' },
        { label: 'Critical (81-100)', value: 189, color: '#ef4444' },
    ];

    const total = data.reduce((s, d) => s + d.value, 0);
    let startAngle = -Math.PI / 2;

    data.forEach((seg, i) => {
        const sliceAngle = (seg.value / total) * Math.PI * 2;
        const endAngle = startAngle + sliceAngle;

        ctx.beginPath();
        ctx.arc(cx, cy, outerR, startAngle, endAngle);
        ctx.arc(cx, cy, innerR, endAngle, startAngle, true);
        ctx.closePath();
        ctx.fillStyle = seg.color;
        ctx.fill();

        // Subtle separator
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, endAngle - 0.01, endAngle + 0.01);
        ctx.arc(cx, cy, innerR, endAngle + 0.01, endAngle - 0.01, true);
        ctx.closePath();
        ctx.fillStyle = '#0a0b14';
        ctx.fill();

        startAngle = endAngle;
    });

    // Center text
    ctx.fillStyle = '#e8eaff';
    ctx.font = '700 22px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(total.toLocaleString(), cx, cy - 6);
    ctx.fillStyle = '#8b8ea8';
    ctx.font = '500 11px Inter, sans-serif';
    ctx.fillText('Total Analyzed', cx, cy + 14);

    // Legend below
    const legendY = cy + outerR + 24;
    const legendSpacing = W / (data.length + 1);
    data.forEach((seg, i) => {
        const lx = legendSpacing * (i + 1);

        ctx.beginPath();
        ctx.arc(lx - 20, legendY, 4, 0, Math.PI * 2);
        ctx.fillStyle = seg.color;
        ctx.fill();

        ctx.fillStyle = '#8b8ea8';
        ctx.font = '500 10px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(seg.label, lx - 13, legendY + 3);
    });
}

// Gauge Chart
function drawGaugeChart(value) {
    const canvas = document.getElementById('gaugeChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    const W = rect.width;
    const H = rect.height;

    ctx.clearRect(0, 0, W, H);

    const cx = W / 2;
    const cy = H - 10;
    const r = Math.min(W, H) * 0.7;
    const lineWidth = 14;

    // Background arc
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, 0);
    ctx.strokeStyle = 'rgba(99,102,241,0.1)';
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Gradient arc
    const pct = clamp(value / 100, 0, 1);
    const endAngle = Math.PI + pct * Math.PI;

    const gradient = ctx.createLinearGradient(cx - r, cy, cx + r, cy);
    gradient.addColorStop(0, '#10b981');
    gradient.addColorStop(0.4, '#f59e0b');
    gradient.addColorStop(0.7, '#f43f5e');
    gradient.addColorStop(1, '#ef4444');

    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, endAngle);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Needle indicator dot
    const needleX = cx + r * Math.cos(endAngle);
    const needleY = cy + r * Math.sin(endAngle);
    ctx.beginPath();
    ctx.arc(needleX, needleY, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(needleX, needleY, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#f59e0b';
    ctx.fill();
}

// Geographic Hotspots Canvas
let geoCanvasInitialized = false;
let geoW = 0, geoH = 0;

function initGeoCanvas() {
    const canvas = document.getElementById('geoCanvas');
    if (!canvas) return false;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return false;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    geoW = rect.width;
    geoH = rect.height;
    geoCanvasInitialized = true;
    return true;
}

function drawGeoMap() {
    const canvas = document.getElementById('geoCanvas');
    if (!canvas) return;
    if (!geoCanvasInitialized) {
        if (!initGeoCanvas()) return;
    }
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = geoW;
    const H = geoH;

    ctx.clearRect(0, 0, W, H);

    // Dark background with subtle grid
    ctx.fillStyle = 'rgba(17,18,39,0.5)';
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = 'rgba(99,102,241,0.06)';
    ctx.lineWidth = 0.5;
    for (let x = 0; x < W; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
    }
    for (let y = 0; y < H; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
    }

    // Simplified world map outline (very abstract)
    ctx.strokeStyle = 'rgba(99,102,241,0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    // North America
    ctx.moveTo(W * 0.12, H * 0.25);
    ctx.lineTo(W * 0.22, H * 0.20);
    ctx.lineTo(W * 0.32, H * 0.25);
    ctx.lineTo(W * 0.35, H * 0.40);
    ctx.lineTo(W * 0.30, H * 0.50);
    ctx.lineTo(W * 0.25, H * 0.48);
    ctx.lineTo(W * 0.18, H * 0.35);
    ctx.closePath();
    ctx.stroke();

    // South America
    ctx.beginPath();
    ctx.moveTo(W * 0.28, H * 0.52);
    ctx.lineTo(W * 0.35, H * 0.55);
    ctx.lineTo(W * 0.38, H * 0.70);
    ctx.lineTo(W * 0.35, H * 0.85);
    ctx.lineTo(W * 0.30, H * 0.80);
    ctx.lineTo(W * 0.27, H * 0.60);
    ctx.closePath();
    ctx.stroke();

    // Europe/Africa
    ctx.beginPath();
    ctx.moveTo(W * 0.44, H * 0.18);
    ctx.lineTo(W * 0.52, H * 0.20);
    ctx.lineTo(W * 0.55, H * 0.30);
    ctx.lineTo(W * 0.52, H * 0.42);
    ctx.lineTo(W * 0.48, H * 0.55);
    ctx.lineTo(W * 0.50, H * 0.70);
    ctx.lineTo(W * 0.46, H * 0.75);
    ctx.lineTo(W * 0.44, H * 0.60);
    ctx.lineTo(W * 0.42, H * 0.40);
    ctx.closePath();
    ctx.stroke();

    // Asia
    ctx.beginPath();
    ctx.moveTo(W * 0.55, H * 0.20);
    ctx.lineTo(W * 0.70, H * 0.18);
    ctx.lineTo(W * 0.82, H * 0.25);
    ctx.lineTo(W * 0.85, H * 0.35);
    ctx.lineTo(W * 0.78, H * 0.45);
    ctx.lineTo(W * 0.70, H * 0.50);
    ctx.lineTo(W * 0.62, H * 0.45);
    ctx.lineTo(W * 0.58, H * 0.35);
    ctx.closePath();
    ctx.stroke();

    // Hotspots
    const time = Date.now() / 1000;
    GEO_HOTSPOTS.forEach(spot => {
        const sx = spot.x * W;
        const sy = spot.y * H;
        const pulseScale = 1 + Math.sin(time * 2 + spot.x * 10) * 0.15;
        const baseR = 6 + spot.intensity * 12;

        // Outer glow
        const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, baseR * 2.5 * pulseScale);
        glow.addColorStop(0, `rgba(239,68,68,${spot.intensity * 0.3})`);
        glow.addColorStop(1, 'rgba(239,68,68,0)');
        ctx.beginPath();
        ctx.arc(sx, sy, baseR * 2.5 * pulseScale, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(sx, sy, baseR * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(239,68,68,${0.5 + spot.intensity * 0.5})`;
        ctx.fill();

        // Label
        ctx.fillStyle = 'rgba(232,234,255,0.8)';
        ctx.font = '500 9px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(spot.name, sx, sy - baseR - 4);
    });

    // Legend
    const legendContainer = document.getElementById('geo-legend');
    if (legendContainer && legendContainer.children.length === 0) {
        legendContainer.innerHTML = GEO_HOTSPOTS.map(s => `
            <span class="geo-legend-item">
                <span class="geo-legend-dot" style="background:rgba(239,68,68,${0.4 + s.intensity * 0.6});"></span>
                ${s.name} (${s.count})
            </span>
        `).join('');
    }
}

// ---- ANIMATED COUNTER ----
function animateCounter(id, target, prefix, suffix, duration) {
    const el = document.getElementById(id);
    if (!el) return;
    const text = el.textContent;

    let start = 0;
    const startTime = performance.now();

    function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);

        if (typeof prefix === 'string' && prefix.includes('$')) {
            if (target >= 1000000) {
                el.textContent = prefix + (current / 1000000).toFixed(2) + suffix;
            } else {
                el.textContent = prefix + current.toLocaleString() + suffix;
            }
        } else {
            el.textContent = (prefix || '') + current.toLocaleString() + (suffix || '');
        }

        if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
}

// ---- TOAST NOTIFICATIONS ----
function showToast(type, title, message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const icons = { warning: '⚠️', danger: '🚨', success: '✅' };
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div class="toast-icon ${type}">${icons[type] || '🔔'}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('leaving');
        setTimeout(() => toast.remove(), 300);
    }, 5000);
}

// ---- LIVE SIMULATION ----
let toastInterval;
function startLiveSimulation() {
    const toastMessages = [
        { type: 'danger', title: 'New Fraud Alert', message: 'Suspicious transaction detected: $8,240 from unknown device' },
        { type: 'warning', title: 'Risk Score Spike', message: 'Account #6291 risk score increased to 89/100' },
        { type: 'danger', title: 'Velocity Alert', message: '15 transactions in 30 seconds from single card' },
        { type: 'success', title: 'Threat Neutralized', message: 'Blocked unauthorized transfer attempt: $23,400' },
        { type: 'warning', title: 'Geo Anomaly', message: 'Login from 2 countries within 5 minutes detected' },
        { type: 'danger', title: 'Card Testing', message: 'Pattern detected: 8 micro-transactions on card ending 4521' },
        { type: 'success', title: 'Case Resolved', message: 'Investigation #FR-2841 confirmed as false positive' },
    ];

    let idx = 0;
    toastInterval = setInterval(() => {
        const msg = toastMessages[idx % toastMessages.length];
        showToast(msg.type, msg.title, msg.message);
        idx++;
    }, 8000);

    // First toast after 3 seconds
    setTimeout(() => {
        showToast('danger', 'Real-time Alert', 'High-risk transaction flagged: $15,700 wire transfer to offshore account');
    }, 3000);
}

// ---- GEO MAP ANIMATION ----
let geoAnimFrame;
function animateGeoMap() {
    drawGeoMap();
    geoAnimFrame = requestAnimationFrame(animateGeoMap);
}

// ---- RESIZE HANDLER ----
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        drawFraudTrendChart();
        drawRiskScoreChart();
        drawGaugeChart(67);
        geoCanvasInitialized = false;
        drawGeoMap();
    }, 200);
});

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
    // Render data
    renderCategories();
    renderAlerts();
    renderTransactions();

    // Draw charts
    setTimeout(() => {
        drawFraudTrendChart();
        drawRiskScoreChart();
        drawGaugeChart(67);
        animateGeoMap();
    }, 300);

    // Animate counters
    animateCounter('stat-total-value', 24847, '', '', 1500);
    animateCounter('stat-flagged-value', 342, '', '', 1500);
    animateCounter('stat-confirmed-value', 89, '', '', 1500);
    animateCounter('stat-prevented-value', 1240000, '$', 'M', 1800);

    // Start live simulation
    startLiveSimulation();

    // Set date
    const dateEl = document.getElementById('current-date');
    if (dateEl) {
        dateEl.textContent = new Date().toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
    }
});
