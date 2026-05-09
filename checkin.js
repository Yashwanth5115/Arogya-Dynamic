import { patient, appointment } from '../mock-data.js';

export function renderCheckin() {
    return `
    <div class="fade-slide-up">
        <h1 class="section-title">Smart Check-In</h1>
        <p class="section-subtitle">Scan your ABHA QR code to begin your hospital visit</p>

        <div class="grid-2 gap-md">
            <div class="card" style="text-align:center">
                <div id="qr-area" style="width:200px;height:200px;margin:0 auto 20px;background:var(--bg);border:2px dashed var(--border);border-radius:var(--radius);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px">
                    <i data-lucide="scan-line" style="width:48px;height:48px;color:var(--text-tertiary)"></i>
                    <span style="font-size:0.85rem;color:var(--text-secondary)">Position QR code here</span>
                </div>
                <button class="btn btn-primary btn-lg" id="btn-scan" style="width:100%">
                    <i data-lucide="scan-line" style="width:18px;height:18px"></i> Simulate ABHA Scan
                </button>
            </div>

            <div id="checkin-result" style="display:none" class="flex-col gap-md">
                <div class="card">
                    <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px">
                        <div style="width:56px;height:56px;background:var(--primary);color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.2rem;font-weight:700">${patient.initials}</div>
                        <div>
                            <h3 style="font-size:1.1rem;font-weight:700">${patient.name}</h3>
                            <p style="font-size:0.8rem;color:var(--text-secondary)">ABHA: ${patient.id}</p>
                        </div>
                        <span class="badge badge-success" style="margin-left:auto">Verified</span>
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:0.875rem">
                        <div><span style="color:var(--text-secondary)">Age:</span> ${patient.age} yrs</div>
                        <div><span style="color:var(--text-secondary)">Gender:</span> ${patient.gender}</div>
                        <div><span style="color:var(--text-secondary)">Blood Group:</span> <strong style="color:var(--error)">${patient.bloodGroup}</strong></div>
                        <div><span style="color:var(--text-secondary)">Phone:</span> ${patient.phone}</div>
                    </div>
                </div>
                <div class="card card-sm" style="background:var(--primary-50);border-color:#99F6E4">
                    <div style="display:flex;align-items:center;gap:12px">
                        <i data-lucide="ticket" style="width:24px;height:24px;color:var(--primary)"></i>
                        <div>
                            <div style="font-size:0.8rem;color:var(--text-secondary)">Your Token Number</div>
                            <div style="font-size:2rem;font-weight:800;color:var(--primary)">${appointment.token}</div>
                        </div>
                        <span class="badge badge-success" style="margin-left:auto">Generated</span>
                    </div>
                </div>
            </div>
        </div>
    </div>`;
}

export function initCheckin() {
    const btn = document.getElementById('btn-scan');
    const result = document.getElementById('checkin-result');
    const qrArea = document.getElementById('qr-area');
    if (!btn) return;
    btn.addEventListener('click', () => {
        btn.disabled = true;
        btn.innerHTML = '<span class="skeleton" style="width:20px;height:20px;display:inline-block;border-radius:50%"></span> Scanning...';
        qrArea.style.borderColor = 'var(--primary)';
        qrArea.innerHTML = '<div class="skeleton" style="width:160px;height:160px"></div>';
        setTimeout(() => {
            qrArea.innerHTML = '<i data-lucide="check-circle" style="width:48px;height:48px;color:var(--success)"></i><span style="color:var(--success);font-weight:600">Verified!</span>';
            if (typeof lucide !== 'undefined') lucide.createIcons();
            result.style.display = 'flex';
            result.classList.add('fade-slide-up');
            btn.innerHTML = '<i data-lucide="check" style="width:18px;height:18px"></i> Checked In';
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-outline');
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 1500);
    });
}
