export class ConsentView {
    constructor(container, surface, stateData, i18n) {
        this.container = container;
        this.surface = surface;
        this.stateData = stateData;
        this.i18n = i18n;
        this.element = null;
        
        // Signature canvas state
        this.isDrawing = false;
        this.ctx = null;
    }

    render() {
        const html = `
            <div class="view-container active" id="consent-view">
                <div class="glass-card fragment delay-1" id="consent-view-content">
                    
                    <div class="consent-header">
                        <h2 data-i18n="consent.title" style="color: var(--accent-cyan);">Data Sharing Consent</h2>
                        <p style="color: var(--text-secondary); margin-top: var(--space-sm);" data-i18n="consent.description">
                            Please review and approve the data sharing request from Apollo City Center.
                        </p>
                    </div>

                    <div class="consent-body mt-lg">
                        
                        <!-- Toggles -->
                        <div class="toggle-group fragment delay-2">
                            <div class="toggle-item">
                                <span data-i18n="consent.share_records">Share Health Records (ABHA)</span>
                                <label class="switch">
                                    <input type="checkbox" checked>
                                    <span class="slider round"></span>
                                </label>
                            </div>
                            <div class="toggle-item">
                                <span data-i18n="consent.share_vitals">Share Real-time Vitals</span>
                                <label class="switch">
                                    <input type="checkbox" checked>
                                    <span class="slider round"></span>
                                </label>
                            </div>
                            <div class="toggle-item">
                                <span data-i18n="consent.share_location">Share Indoor Location</span>
                                <label class="switch">
                                    <input type="checkbox" checked>
                                    <span class="slider round"></span>
                                </label>
                            </div>
                        </div>

                        <!-- Signature Pad -->
                        <div class="signature-section fragment delay-3 mt-lg">
                            <div class="sig-header">
                                <span data-i18n="consent.sign_here">Sign Here</span>
                                <button id="btn-clear-sig" class="btn-text" data-i18n="consent.clear_sign">Clear</button>
                            </div>
                            <div class="sig-pad">
                                <canvas id="signature-canvas" width="400" height="150"></canvas>
                            </div>
                        </div>

                    </div>

                    <div class="consent-actions mt-xl fragment delay-4">
                        <button class="btn-primary decline" id="btn-decline">
                            <span data-i18n="consent.decline_btn">Decline</span>
                        </button>
                        <button class="btn-primary" id="btn-accept">
                            <span data-i18n="consent.accept_btn">Accept & Share</span>
                        </button>
                    </div>
                </div>
            </div>

            <style>
                .mt-lg { margin-top: var(--space-lg); }
                .mt-xl { margin-top: var(--space-xl); }

                /* Toggle Switches */
                .toggle-group {
                    display: flex;
                    flex-direction: column;
                    gap: var(--space-md);
                    background: rgba(0,0,0,0.3);
                    padding: var(--space-md);
                    border-radius: var(--radius-md);
                    border: var(--border-metal);
                }
                .toggle-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-size: 0.95rem;
                }

                .switch {
                    position: relative;
                    display: inline-block;
                    width: 44px;
                    height: 24px;
                }
                .switch input { opacity: 0; width: 0; height: 0; }
                .slider {
                    position: absolute;
                    cursor: pointer;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background-color: rgba(255,255,255,0.2);
                    transition: .4s;
                }
                .slider:before {
                    position: absolute;
                    content: "";
                    height: 18px; width: 18px;
                    left: 3px; bottom: 3px;
                    background-color: white;
                    transition: .4s;
                }
                input:checked + .slider { background-color: var(--accent-cyan); box-shadow: 0 0 10px var(--accent-glow); }
                input:checked + .slider:before { transform: translateX(20px); }
                .slider.round { border-radius: 24px; }
                .slider.round:before { border-radius: 50%; }

                /* Signature Pad */
                .sig-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: var(--space-sm);
                    font-size: 0.9rem;
                    color: var(--text-secondary);
                }
                .btn-text {
                    background: none; border: none;
                    color: var(--accent-cyan);
                    cursor: pointer; font-family: var(--font-body);
                }
                .btn-text:hover { text-decoration: underline; }
                
                .sig-pad {
                    background: rgba(0,0,0,0.5);
                    border: 1px dashed rgba(0, 240, 255, 0.5);
                    border-radius: var(--radius-md);
                    overflow: hidden;
                    touch-action: none; /* Prevent scrolling on mobile while drawing */
                }
                canvas {
                    cursor: crosshair;
                    width: 100%;
                    display: block;
                }

                /* Actions */
                .consent-actions {
                    display: flex;
                    gap: var(--space-md);
                }
                .consent-actions .btn-primary { flex: 1; }
                .btn-primary.decline {
                    background: transparent;
                    border-color: rgba(255, 255, 255, 0.2);
                    color: var(--text-secondary);
                    box-shadow: none;
                }
                .btn-primary.decline::after { display: none; }
                .btn-primary.decline:hover {
                    background: rgba(255, 59, 48, 0.1);
                    border-color: var(--status-red);
                    color: var(--status-red);
                }
            </style>
        `;

        this.container.insertAdjacentHTML('beforeend', html);
        this.element = document.getElementById('consent-view');

        this._initSignaturePad();
        this.bindEvents();
    }

    _initSignaturePad() {
        const canvas = document.getElementById('signature-canvas');
        if (!canvas) return;

        // Make canvas responsive
        const updateCanvasSize = () => {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = 150;
        };
        updateCanvasSize();
        // window.addEventListener('resize', updateCanvasSize); // simplified for hackathon

        this.ctx = canvas.getContext('2d');
        this.ctx.strokeStyle = '#00F0FF';
        this.ctx.lineWidth = 3;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';

        // Mouse events
        canvas.addEventListener('mousedown', this._startDrawing.bind(this));
        canvas.addEventListener('mousemove', this._draw.bind(this));
        canvas.addEventListener('mouseup', this._stopDrawing.bind(this));
        canvas.addEventListener('mouseout', this._stopDrawing.bind(this));

        // Touch events
        canvas.addEventListener('touchstart', this._handleTouchStart.bind(this), {passive: false});
        canvas.addEventListener('touchmove', this._handleTouchMove.bind(this), {passive: false});
        canvas.addEventListener('touchend', this._stopDrawing.bind(this));
    }

    _getPos(e) {
        const canvas = document.getElementById('signature-canvas');
        const rect = canvas.getBoundingClientRect();
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    _startDrawing(e) {
        this.isDrawing = true;
        const pos = this._getPos(e);
        this.ctx.beginPath();
        this.ctx.moveTo(pos.x, pos.y);
    }

    _draw(e) {
        if (!this.isDrawing) return;
        const pos = this._getPos(e);
        this.ctx.lineTo(pos.x, pos.y);
        this.ctx.stroke();
        
        // Add subtle glow
        this.ctx.shadowColor = '#00F0FF';
        this.ctx.shadowBlur = 5;
    }

    _stopDrawing() {
        this.isDrawing = false;
        this.ctx.shadowBlur = 0; // reset
    }

    _handleTouchStart(e) {
        e.preventDefault(); // Prevent scrolling
        this._startDrawing(e);
    }

    _handleTouchMove(e) {
        e.preventDefault(); // Prevent scrolling
        this._draw(e);
    }

    bindEvents() {
        const btnClear = document.getElementById('btn-clear-sig');
        if (btnClear) {
            btnClear.addEventListener('click', () => {
                const canvas = document.getElementById('signature-canvas');
                this.ctx.clearRect(0, 0, canvas.width, canvas.height);
            });
        }

        const btnAccept = document.getElementById('btn-accept');
        if (btnAccept) {
            btnAccept.addEventListener('click', () => {
                // In a real app, we would gather the consent payload here
                // For demo, loop back to scan
                this.surface.transitionTo('IDLE');
            });
        }
        
        const btnDecline = document.getElementById('btn-decline');
        if (btnDecline) {
            btnDecline.addEventListener('click', () => {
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
