import { labReports, prescriptions, visits, patient } from '../mock-data.js';

export function renderRecords() {
    const statusBadge = s => s === 'Ready' ? 'badge-success' : s === 'Processing' ? 'badge-warning' : 'badge-neutral';

    return `
    <div class="fade-slide-up">
        <h1 class="section-title">Medical Records</h1>
        <p class="section-subtitle">View prescriptions, lab reports, and visit history</p>

        <div class="tabs" id="records-tabs">
            <button class="tab-btn active" data-tab="lab">Lab Reports</button>
            <button class="tab-btn" data-tab="rx">Prescriptions</button>
            <button class="tab-btn" data-tab="visits">Visit History</button>
        </div>

        <div id="tab-lab" class="tab-content">
            <div class="card" style="padding:0;overflow:hidden">
                <table class="data-table">
                    <thead><tr><th>Test</th><th>Date</th><th>Doctor</th><th>Status</th><th></th></tr></thead>
                    <tbody>
                        ${labReports.map(r => `<tr>
                            <td><strong>${r.test}</strong><br><span style="font-size:0.75rem;color:var(--text-tertiary)">${r.id}</span></td>
                            <td>${r.date}</td>
                            <td>${r.doctor}</td>
                            <td><span class="badge ${statusBadge(r.status)}">${r.status}</span></td>
                            <td>${r.status === 'Ready' ? '<button class="btn btn-sm btn-outline consent-trigger" data-type="lab">Share</button>' : ''}</td>
                        </tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <div id="tab-rx" class="tab-content" style="display:none">
            <div class="flex-col gap-md">
                ${prescriptions.map(p => `
                <div class="card card-sm" style="display:flex;justify-content:space-between;align-items:center">
                    <div>
                        <strong>${p.id}</strong> — ${p.doctor}
                        <div style="font-size:0.8rem;color:var(--text-secondary)">${p.date} · ${p.items} items</div>
                    </div>
                    <span class="badge ${p.status === 'Active' ? 'badge-success' : 'badge-neutral'}">${p.status}</span>
                </div>`).join('')}
            </div>
        </div>

        <div id="tab-visits" class="tab-content" style="display:none">
            <div class="card" style="padding:0;overflow:hidden">
                <table class="data-table">
                    <thead><tr><th>Date</th><th>Department</th><th>Doctor</th><th>Type</th></tr></thead>
                    <tbody>
                        ${visits.map(v => `<tr><td>${v.date}</td><td>${v.dept}</td><td>${v.doctor}</td><td><span class="badge badge-neutral">${v.type}</span></td></tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    </div>`;
}

export function initRecords() {
    document.querySelectorAll('#records-tabs .tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#records-tabs .tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.tab-content').forEach(c => c.style.display = 'none');
            document.getElementById('tab-' + btn.dataset.tab).style.display = 'block';
        });
    });
}
