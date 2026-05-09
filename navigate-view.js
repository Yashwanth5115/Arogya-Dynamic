import { HospitalMap } from '../hospital-map.js';

export class NavigateView {
    constructor(container, surface, stateData, i18n) {
        this.container = container;
        this.surface = surface;
        this.stateData = stateData;
        this.i18n = i18n;
        this.element = null;
        this.mapEngine = null;
    }

    render() {
        const inventory = this.stateData.hospitalStatus;
        const recDept = this.stateData.patientProfile?.risk_assessment?.recommended_department || 'CARDIOLOGY';
        
        const html = `
            <div class="view-container active" id="navigate-view">
                
                <!-- 3D Map Container (Background) -->
                <div id="map-container" class="fragment delay-1"></div>

                <!-- UI Overlay -->
                <div class="nav-overlay fragment delay-2">
                    <div class="glass-card nav-header">
                        <h2 data-i18n="navigate.title">Hospital Navigation</h2>
                        <p class="mt-sm" style="color: var(--text-secondary); font-size: 0.9rem;" data-i18n="navigate.current_loc">Current Location: Entrance</p>
                    </div>

                    <div class="glass-card nav-controls mt-md">
                        <div class="dest-selector">
                            <label data-i18n="navigate.select_dest">Select Destination</label>
                            <select id="dept-select" class="custom-select mt-sm">
                                <option value="CARDIOLOGY" ${recDept === 'CARDIOLOGY' ? 'selected' : ''}>Cardiology</option>
                                <option value="EMERGENCY" ${recDept === 'EMERGENCY' ? 'selected' : ''}>Emergency Room</option>
                                <option value="PHARMACY">Pharmacy</option>
                                <option value="ICU">ICU</option>
                            </select>
                        </div>
                        
                        <div class="inventory-status mt-md">
                            <div class="status-chip ${inventory.inventory.beds.cardiology_ward.status.toLowerCase()}">
                                <span>Cardiology Beds: </span>
                                <strong>${inventory.inventory.beds.cardiology_ward.available} Available</strong>
                            </div>
                        </div>
                        
                        <!-- Added Details -->
                        <div class="nav-details mt-md" style="background: rgba(0,0,0,0.3); padding: var(--space-md); border-radius: var(--radius-sm); border: var(--border-metal); font-size: 0.85rem;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-sm);">
                                <span style="color: var(--text-secondary);">Doctor on Duty:</span>
                                <strong style="color: var(--accent-cyan);">Dr. Ramesh Gupta</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <span style="color: var(--text-secondary);">Est. Walk Time:</span>
                                <strong>3 mins</strong>
                            </div>
                        </div>

                        <button class="btn-primary fragment delay-3" id="btn-arrived" style="width: 100%; margin-top: var(--space-lg);">
                            <span data-i18n="navigate.proceed_btn">Arrived at Destination</span>
                        </button>
                    </div>
                </div>
            </div>

            <style>
                #navigate-view {
                    padding: 0; /* Full bleed */
                    position: relative;
                }
                
                /* Override to allow map interaction */
                #navigate-view.active {
                    pointer-events: none; /* Let clicks pass to map */
                }
                
                .nav-overlay {
                    position: absolute;
                    top: var(--space-xl);
                    left: var(--space-xl);
                    width: 320px;
                    z-index: 10;
                    pointer-events: auto; /* Catch clicks on UI */
                }
                
                .nav-header h2 { color: var(--accent-cyan); }
                .mt-sm { margin-top: var(--space-sm); }
                
                .custom-select {
                    width: 100%;
                    padding: var(--space-sm) var(--space-md);
                    background: rgba(0,0,0,0.5);
                    color: var(--text-primary);
                    border: 1px solid rgba(0, 240, 255, 0.3);
                    border-radius: var(--radius-sm);
                    font-family: var(--font-body);
                    outline: none;
                    cursor: pointer;
                }
                .custom-select:focus {
                    border-color: var(--accent-cyan);
                    box-shadow: 0 0 10px var(--accent-glow);
                }
                .custom-select option {
                    background: var(--bg-secondary);
                }

                .status-chip {
                    display: inline-block;
                    padding: 4px 12px;
                    border-radius: var(--radius-pill);
                    font-size: 0.8rem;
                    background: rgba(255,255,255,0.1);
                    border: 1px solid rgba(255,255,255,0.2);
                }
                .status-chip.normal { border-color: var(--status-green); color: var(--status-green); }
                .status-chip.warning { border-color: var(--status-yellow); color: var(--status-yellow); }
                .status-chip.critical { border-color: var(--status-red); color: var(--status-red); }

                @media (max-width: 768px) {
                    .nav-overlay {
                        top: auto;
                        bottom: var(--space-md);
                        left: 50%;
                        transform: translateX(-50%);
                        width: calc(100% - var(--space-xl));
                    }
                }
            </style>
        `;

        this.container.insertAdjacentHTML('beforeend', html);
        this.element = document.getElementById('navigate-view');

        // Initialize Map
        // Ensure container is in DOM before init
        setTimeout(() => {
            this.mapEngine = new HospitalMap('map-container', inventory);
            this.mapEngine.drawPathTo(recDept);
            
            // Add pointer events auto to map container so we can interact
            document.getElementById('map-container').style.pointerEvents = 'auto';
        }, 100);

        this.bindEvents();
    }

    bindEvents() {
        const btn = document.getElementById('btn-arrived');
        if (btn) {
            btn.addEventListener('click', () => {
                this.surface.transitionTo('CONSENT');
            });
        }

        const select = document.getElementById('dept-select');
        if (select) {
            select.addEventListener('change', (e) => {
                if (this.mapEngine) {
                    this.mapEngine.drawPathTo(e.target.value);
                }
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
        
        // Clean up WebGL context
        if (this.mapEngine) {
            this.mapEngine.destroy();
            this.mapEngine = null;
        }
        
        return new Promise(r => setTimeout(r, 300));
    }
}
