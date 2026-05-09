import { journeySteps, appointment, patient } from '../mock-data.js';

export function renderJourney() {
    return `
    <div class="fade-slide-up">
        <h1 class="section-title">Patient Journey</h1>
        <p class="section-subtitle">Your step-by-step progress through today's visit</p>

        <div class="stepper">
            ${journeySteps.map((s, i) => `
                <div class="step ${s.status}">
                    <div class="step-circle">${s.status === 'completed' ? '✓' : s.id}</div>
                    <span>${s.label}</span>
                </div>
                ${i < journeySteps.length - 1 ? `<div class="step-line ${s.status === 'completed' ? 'completed' : ''}"></div>` : ''}
            `).join('')}
        </div>

        <div id="journey-content" class="grid-2 gap-md">
            <div class="card" style="border-left:4px solid var(--primary)">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
                    <span class="badge badge-info">Current Step</span>
                </div>
                <h3 style="font-size:1.1rem;font-weight:700;margin-bottom:12px">Doctor Consultation</h3>
                <div class="flex-col gap-sm" style="font-size:0.875rem">
                    <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">Doctor</span><strong>${appointment.doctor}</strong></div>
                    <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">Department</span><strong>${appointment.department}</strong></div>
                    <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">Room</span><strong>${appointment.room}</strong></div>
                    <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">Status</span><span class="badge badge-warning">Waiting</span></div>
                </div>
                <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border)">
                    <p style="font-size:0.85rem;color:var(--text-secondary)">Please keep your ABHA card and previous reports ready. The doctor will review your vitals before consultation.</p>
                </div>
            </div>

            <div class="flex-col gap-md">
                <div class="card card-sm">
                    <h4 style="font-size:0.9rem;font-weight:600;margin-bottom:8px;color:var(--text-secondary)">Patient Vitals</h4>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:0.875rem">
                        <div class="card card-sm" style="background:var(--bg);text-align:center"><div style="font-size:0.75rem;color:var(--text-secondary)">BP</div><strong>${patient.vitals.bp}</strong></div>
                        <div class="card card-sm" style="background:var(--bg);text-align:center"><div style="font-size:0.75rem;color:var(--text-secondary)">Heart Rate</div><strong>${patient.vitals.heartRate} bpm</strong></div>
                        <div class="card card-sm" style="background:var(--bg);text-align:center"><div style="font-size:0.75rem;color:var(--text-secondary)">Temp</div><strong>${patient.vitals.temperature}°F</strong></div>
                        <div class="card card-sm" style="background:var(--bg);text-align:center"><div style="font-size:0.75rem;color:var(--text-secondary)">SpO2</div><strong>${patient.vitals.spo2}%</strong></div>
                    </div>
                </div>
                <div class="card card-sm">
                    <h4 style="font-size:0.9rem;font-weight:600;margin-bottom:8px;color:var(--text-secondary)">Known Allergies</h4>
                    <div style="display:flex;gap:6px;flex-wrap:wrap">
                        ${patient.allergies.map(a => `<span class="badge badge-error">${a}</span>`).join('')}
                    </div>
                </div>
                <div class="card card-sm">
                    <h4 style="font-size:0.9rem;font-weight:600;margin-bottom:8px;color:var(--text-secondary)">Next Step Preview</h4>
                    <p style="font-size:0.85rem;color:var(--text-secondary)">After consultation, you may be directed to Lab Tests (Blood work, ECG). The system will update automatically.</p>
                </div>
            </div>
        </div>
    </div>`;
}
