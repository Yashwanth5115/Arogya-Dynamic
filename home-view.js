export class HomeView {
    constructor(container, surface, stateData, i18n) {
        this.container = container;
        this.surface = surface;
        this.stateData = stateData;
        this.i18n = i18n;
        this.element = null;
    }

    render() {
        const html = `
            <div class="view-container active" id="home-view">
                <!-- Deep background glow specifically for home -->
                <div class="home-glow"></div>
                
                <div class="deep-card fragment delay-1" id="home-view-content">
                    
                    <!-- Grand Logo Section -->
                    <div class="grand-logo-container fragment delay-2">
                        <div class="logo-ring ring-1"></div>
                        <div class="logo-ring ring-2"></div>
                        <div class="logo-ring ring-3"></div>
                        <div class="grand-logo"></div>
                    </div>

                    <h2 data-i18n="home.title" class="home-title fragment delay-3">Hospital Management Dashboard</h2>
                    <p data-i18n="home.subtitle" class="home-subtitle fragment delay-3">Central Kiosk Overview</p>
                    
                    <p data-i18n="home.welcome" class="home-welcome fragment delay-4">
                        Welcome to the Arogya-Dynamic next-generation hospital network.
                    </p>

                    <!-- Deep Inset Stats -->
                    <div class="deep-stats fragment delay-5">
                        <div class="deep-stat-box">
                            <div class="ds-value">3,492</div>
                            <div class="ds-label">Patients Today</div>
                        </div>
                        <div class="deep-stat-box highlight">
                            <div class="ds-value">Optimal</div>
                            <div class="ds-label">System Load</div>
                        </div>
                        <div class="deep-stat-box alert">
                            <div class="ds-value">12</div>
                            <div class="ds-label">Active Emergencies</div>
                        </div>
                    </div>

                    <!-- Hospital Departments Grid -->
                    <div class="dept-container fragment delay-6">
                        <h3 style="color: var(--accent-cyan); text-align: left; margin-bottom: var(--space-md); letter-spacing: 2px; text-transform: uppercase; font-size: 1rem;">Facility Network Topology</h3>
                        <div class="dept-grid">
                            <!-- Clinical Services -->
                            <div class="dept-card">
                                <h4>Core Clinical</h4>
                                <ul class="dept-list">
                                    <li>Emergency (ED/ER)</li>
                                    <li>Cardiology</li>
                                    <li>Neurology</li>
                                    <li>Pediatrics</li>
                                    <li>Obstetrics & Gynecology</li>
                                    <li>Oncology</li>
                                    <li>Orthopedics</li>
                                    <li>General Surgery</li>
                                    <li>Psychiatry</li>
                                </ul>
                            </div>
                            
                            <!-- Intensive Care -->
                            <div class="dept-card">
                                <h4>Intensive & Specialized</h4>
                                <ul class="dept-list">
                                    <li>Intensive Care Unit (ICU)</li>
                                    <li>Neonatal ICU (NICU)</li>
                                    <li>Operating Theatre (OT)</li>
                                    <li>Coronary Care Unit (CCU)</li>
                                    <li>Burn Unit</li>
                                </ul>
                            </div>

                            <!-- Diagnostic -->
                            <div class="dept-card">
                                <h4>Support & Diagnostic</h4>
                                <ul class="dept-list">
                                    <li>Radiology</li>
                                    <li>Pathology / Laboratory</li>
                                    <li>Pharmacy</li>
                                    <li>Medical Records</li>
                                    <li>Dietary Department</li>
                                    <li>CSSD (Sterilization)</li>
                                </ul>
                            </div>

                            <!-- Operational -->
                            <div class="dept-card">
                                <h4>Operational & Admin</h4>
                                <ul class="dept-list">
                                    <li>Administration</li>
                                    <li>Housekeeping</li>
                                    <li>Laundry Services</li>
                                    <li>Security</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="home-action fragment delay-6" style="margin-top: var(--space-xl);">
                        <button class="btn-primary deep-btn" id="btn-start-surface">
                            <span data-i18n="home.start_btn">Go to Care Surface</span>
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.container.insertAdjacentHTML('beforeend', html);
        this.element = document.getElementById('home-view');

        this.bindEvents();
    }

    bindEvents() {
        const btn = document.getElementById('btn-start-surface');
        if (btn) {
            btn.addEventListener('click', () => {
                this.surface.transitionTo('IDLE');
            });
        }
    }

    async assemble() {
        const fragments = this.element.querySelectorAll('.fragment');
        fragments.forEach(f => f.classList.add('assemble'));
        return new Promise(r => setTimeout(r, 600));
    }

    async disassemble() {
        if (!this.element) return;
        const fragments = this.element.querySelectorAll('.fragment');
        fragments.forEach(f => {
            f.classList.remove('assemble');
            f.classList.add('disassemble');
        });
        return new Promise(r => setTimeout(r, 300));
    }
}
