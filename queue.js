import { queueData, appointment } from '../mock-data.js';

export function renderQueue() {
    const pct = Math.round(((queueData.totalInQueue - queueData.position) / queueData.totalInQueue) * 100);

    return `
    <div class="fade-slide-up">
        <h1 class="section-title">Queue Status</h1>
        <p class="section-subtitle">${queueData.department} — Real-time queue information</p>

        <div class="grid-2 gap-md">
            <div class="card" style="text-align:center">
                <div style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:8px">Your Token</div>
                <div class="token-number">${queueData.token}</div>
                <div class="token-label">${appointment.department}</div>
                <div style="margin-top:20px">
                    <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-secondary);margin-bottom:6px">
                        <span>Queue Progress</span><span>${pct}%</span>
                    </div>
                    <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
                </div>
            </div>

            <div class="flex-col gap-md">
                <div class="card card-sm stat-card">
                    <div class="stat-icon amber"><i data-lucide="clock"></i></div>
                    <div><div class="stat-label">Estimated Wait</div><div class="stat-value">${queueData.estimatedWait} min</div></div>
                </div>
                <div class="card card-sm stat-card">
                    <div class="stat-icon teal"><i data-lucide="hash"></i></div>
                    <div><div class="stat-label">Position in Queue</div><div class="stat-value">#${queueData.position}</div></div>
                </div>
                <div class="card card-sm stat-card">
                    <div class="stat-icon blue"><i data-lucide="user-check"></i></div>
                    <div><div class="stat-label">Currently Serving</div><div class="stat-value" style="font-size:1.1rem">${queueData.currentToken}</div></div>
                </div>
                <div class="card card-sm stat-card">
                    <div class="stat-icon ${queueData.doctorStatus.includes('In') ? 'amber' : 'teal'}"><i data-lucide="stethoscope"></i></div>
                    <div><div class="stat-label">Doctor Status</div><div class="stat-value" style="font-size:1rem">${queueData.doctorStatus}</div></div>
                </div>
            </div>
        </div>
    </div>`;
}
