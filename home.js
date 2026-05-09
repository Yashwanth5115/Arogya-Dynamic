import { patient, appointment, departments, queueData } from '../mock-data.js';

export function renderHome() {
    return `
    <div class="fade-slide-up">
        <h1 class="section-title">Welcome back, ${patient.name}</h1>
        <p class="section-subtitle">Here's your health overview for today</p>

        <div class="grid-4 gap-md">
            <div class="card card-sm stat-card">
                <div class="stat-icon teal"><i data-lucide="calendar-check"></i></div>
                <div><div class="stat-label">Today's Appointment</div><div class="stat-value" style="font-size:1.1rem">${appointment.time}</div></div>
            </div>
            <div class="card card-sm stat-card">
                <div class="stat-icon blue"><i data-lucide="user"></i></div>
                <div><div class="stat-label">Doctor</div><div class="stat-value" style="font-size:1.1rem">${appointment.doctor}</div></div>
            </div>
            <div class="card card-sm stat-card">
                <div class="stat-icon amber"><i data-lucide="ticket"></i></div>
                <div><div class="stat-label">Queue Token</div><div class="stat-value" style="font-size:1.1rem">${queueData.token}</div></div>
            </div>
            <div class="card card-sm stat-card">
                <div class="stat-icon red"><i data-lucide="heart-pulse"></i></div>
                <div><div class="stat-label">Blood Pressure</div><div class="stat-value" style="font-size:1.1rem">${patient.vitals.bp}</div></div>
            </div>
        </div>

        <div class="grid-2 gap-md mt-lg">
            <div class="card">
                <h3 style="font-size:1rem;font-weight:700;margin-bottom:16px">Upcoming Appointment</h3>
                <div style="display:flex;flex-direction:column;gap:10px">
                    <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">Doctor</span><strong>${appointment.doctor}</strong></div>
                    <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">Department</span><strong>${appointment.department}</strong></div>
                    <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">Time</span><strong>${appointment.time}</strong></div>
                    <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">Room</span><strong>${appointment.room}</strong></div>
                    <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">Type</span><span class="badge badge-info">${appointment.type}</span></div>
                </div>
            </div>
            <div class="card">
                <h3 style="font-size:1rem;font-weight:700;margin-bottom:16px">Quick Actions</h3>
                <div class="flex-col gap-sm">
                    <button class="btn btn-primary" style="width:100%" data-page="checkin"><i data-lucide="scan-line" style="width:16px;height:16px"></i> Check In Now</button>
                    <button class="btn btn-outline" style="width:100%" data-page="journey"><i data-lucide="route" style="width:16px;height:16px"></i> View Journey</button>
                    <button class="btn btn-outline" style="width:100%" data-page="records"><i data-lucide="file-text" style="width:16px;height:16px"></i> Medical Records</button>
                    <button class="btn btn-outline" style="width:100%" data-page="navigate"><i data-lucide="map-pin" style="width:16px;height:16px"></i> Navigate Hospital</button>
                </div>
            </div>
        </div>

        <div class="card mt-lg">
            <h3 style="font-size:1rem;font-weight:700;margin-bottom:16px">Hospital Departments</h3>
            <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">
                <span class="badge badge-success">● Clinical</span>
                <span class="badge badge-error">● Intensive</span>
                <span class="badge badge-info">● Diagnostic</span>
                <span class="badge badge-warning">● Admin</span>
            </div>
            <div class="dept-grid">
                ${departments.clinical.map(d => `<div class="dept-item"><span class="dept-dot clinical"></span>${d}</div>`).join('')}
                ${departments.intensive.map(d => `<div class="dept-item"><span class="dept-dot intensive"></span>${d}</div>`).join('')}
                ${departments.support.map(d => `<div class="dept-item"><span class="dept-dot support"></span>${d}</div>`).join('')}
                ${departments.admin.map(d => `<div class="dept-item"><span class="dept-dot admin"></span>${d}</div>`).join('')}
            </div>
        </div>
    </div>`;
}
