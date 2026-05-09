import { floorMap, appointment } from '../mock-data.js';

export function renderNavigate() {
    const rooms = floorMap.rooms.map(r => {
        const typeColors = { clinical: '#0F766E', intensive: '#DC2626', support: '#2563EB', admin: '#D97706' };
        const fill = r.active ? '#F0FDFA' : '#F8FAFC';
        const stroke = r.active ? '#0F766E' : '#E2E8F0';
        const sw = r.active ? 2 : 1;
        return `<rect class="map-room ${r.active ? 'active' : ''}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
                <text class="map-label" x="${r.x + r.w/2}" y="${r.y + r.h/2 + 4}" text-anchor="middle">${r.label}</text>
                <circle cx="${r.x + 12}" cy="${r.y + 12}" r="4" fill="${typeColors[r.type]}"/>`;
    }).join('');

    return `
    <div class="fade-slide-up">
        <h1 class="section-title">Hospital Navigation</h1>
        <p class="section-subtitle">Find your way to ${appointment.department} — ${appointment.room}</p>

        <div class="card" style="padding:16px">
            <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">
                <span class="badge badge-success">● Clinical</span>
                <span class="badge badge-error">● Intensive</span>
                <span class="badge badge-info">● Diagnostic</span>
                <span class="badge badge-warning">● Admin</span>
                <span class="badge badge-neutral" style="margin-left:auto">Ground Floor</span>
            </div>
            <div class="floor-map-container">
                <svg class="floor-map-svg" viewBox="0 0 600 340">
                    ${rooms}
                    <path class="map-path" d="${floorMap.pathToCardio}">
                        <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" repeatCount="indefinite"/>
                    </path>
                    <circle cx="90" cy="290" r="6" fill="#0F766E"><animate attributeName="r" values="5;8;5" dur="1.5s" repeatCount="indefinite"/></circle>
                    <text x="90" y="310" text-anchor="middle" font-size="9" fill="#0F766E" font-weight="700" font-family="Inter">You</text>
                </svg>
            </div>
        </div>

        <div class="grid-3 gap-md mt-md">
            <div class="card card-sm">
                <div style="font-size:0.8rem;color:var(--text-secondary)">Destination</div>
                <div style="font-size:1rem;font-weight:700;margin-top:4px">${appointment.department}</div>
                <div style="font-size:0.85rem;color:var(--text-secondary)">${appointment.room}</div>
            </div>
            <div class="card card-sm">
                <div style="font-size:0.8rem;color:var(--text-secondary)">Est. Walking Time</div>
                <div style="font-size:1.5rem;font-weight:800;color:var(--primary);margin-top:4px">3 min</div>
            </div>
            <div class="card card-sm">
                <div style="font-size:0.8rem;color:var(--text-secondary)">Doctor on Duty</div>
                <div style="font-size:1rem;font-weight:700;margin-top:4px">${appointment.doctor}</div>
                <span class="badge badge-success" style="margin-top:4px">Available</span>
            </div>
        </div>
    </div>`;
}
