export class ScanView {
    constructor(container, surface, stateData, i18n) {
        this.container = container;
        this.surface = surface;
        this.stateData = stateData;
        this.i18n = i18n;
        this.element = null;
    }

    render() {
        const isScanning = this.surface.currentState === 'SCANNING';
        
        const html = `
            <div class="view-container active" id="scan-view">
                <div class="glass-card fragment delay-1" id="scan-view-content">
                    <div class="qr-scanner-visual">
                        <div class="qr-frame ${isScanning ? 'scanning' : ''}">
                            <div class="qr-line"></div>
                        </div>
                    </div>
                    
                    <div style="text-align: center;" class="fragment delay-2">
                        <h2 data-i18n="scan.title" style="color: var(--accent-cyan); margin-bottom: var(--space-sm);">Welcome to Arogya-Dynamic</h2>
                        <p data-i18n="scan.subtitle" style="color: var(--text-secondary); font-size: 0.9rem;">Liquid Care Surface Interface</p>
                    </div>

                    <p class="fragment delay-3" data-i18n="scan.instruction" style="text-align: center; margin: var(--space-md) 0;">
                        ${isScanning ? '<span data-i18n="common.loading">Connecting to MCP Network...</span>' : 'Scan your ABHA QR Code to begin your journey'}
                    </p>
                    
                    ${!isScanning ? `
                    <div class="ambient-stats fragment delay-4">
                        <div class="stat-box">
                            <div class="stat-value">99.8%</div>
                            <div class="stat-label">Network Uptime</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-value">142</div>
                            <div class="stat-label">Active Agents</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-value">Secured</div>
                            <div class="stat-label">Data Node</div>
                        </div>
                    </div>
                    ` : ''}

                    ${!isScanning ? `
                    <button class="btn-primary fragment delay-5" id="btn-simulate-scan" style="margin-top: var(--space-xl);">
                        <span data-i18n="scan.simulate_btn">Simulate QR Scan</span>
                    </button>
                    ` : ''}
                </div>
            </div>
            
            <style>
                .qr-scanner-visual {
                    width: 200px;
                    height: 200px;
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .qr-frame {
                    width: 150px;
                    height: 150px;
                    border: 2px solid var(--accent-cyan);
                    border-radius: var(--radius-sm);
                    position: relative;
                    box-shadow: 0 0 20px var(--accent-glow), inset 0 0 20px var(--accent-glow);
                }
                .qr-frame::before, .qr-frame::after {
                    content: '';
                    position: absolute;
                    width: 20px;
                    height: 20px;
                    border: 4px solid #fff;
                }
                .qr-frame::before { top: -4px; left: -4px; border-right: none; border-bottom: none; }
                .qr-frame::after { bottom: -4px; right: -4px; border-left: none; border-top: none; }
                
                .qr-line {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 2px;
                    background: var(--accent-cyan);
                    box-shadow: 0 0 10px var(--accent-cyan);
                    display: none;
                }
                
                .qr-frame.scanning .qr-line {
                    display: block;
                    animation: scanLine 1.5s infinite linear;
                }
                
                @keyframes scanLine {
                    0% { top: 0; opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { top: 100%; opacity: 0; }
                }
            </style>
        `;

        this.container.insertAdjacentHTML('beforeend', html);
        this.element = document.getElementById('scan-view');

        this.bindEvents();
    }

    bindEvents() {
        const btn = document.getElementById('btn-simulate-scan');
        if (btn) {
            btn.addEventListener('click', () => {
                this.surface.transitionTo('SCANNING');
            });
        }
    }

    async assemble() {
        const fragments = this.element.querySelectorAll('.fragment');
        fragments.forEach(f => f.classList.add('assemble'));
        // Wait for animations to finish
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
