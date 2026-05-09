export class TriageView {
    constructor(container, surface, stateData, i18n) {
        this.container = container;
        this.surface = surface;
        this.stateData = stateData;
        this.i18n = i18n;
        this.element = null;
    }

    render() {
        const profile = this.stateData.patientProfile.profile;
        const clinical = this.stateData.patientProfile.clinical_data;
        const risk = this.stateData.patientProfile.risk_assessment;
        
        const html = `
            <div class="view-container active" id="triage-view">
                <div id="triage-view-content">
                    
                    <!-- Left Column: Identity & Vitals -->
                    <div class="triage-col">
                        <div class="glass-card fragment delay-1 profile-header">
                            <div class="avatar-ring ${risk.triage_level.toLowerCase()}">
                                <span>${profile.name.charAt(0)}</span>
                            </div>
                            <div class="profile-info">
                                <h2>${profile.name}</h2>
                                <p>ABHA: ${profile.abha_number}</p>
                                <div class="tags">
                                    <span class="tag">Blood: ${profile.blood_group}</span>
                                    <span class="tag">Age: ${this._calculateAge(profile.dob)}</span>
                                </div>
                            </div>
                        </div>

                        <div class="glass-card fragment delay-2 vitals-card mt-md">
                            <h3 data-i18n="triage.vitals">Real-time Vitals</h3>
                            <div class="vitals-grid">
                                <div class="vital-item">
                                    <span class="v-label" data-i18n="triage.hr">Heart Rate</span>
                                    <span class="v-value ${clinical.vitals.heart_rate > 90 ? 'warning' : ''}">${clinical.vitals.heart_rate} <small>bpm</small></span>
                                </div>
                                <div class="vital-item">
                                    <span class="v-label" data-i18n="triage.bp">BP</span>
                                    <span class="v-value">${clinical.vitals.blood_pressure}</span>
                                </div>
                                <div class="vital-item">
                                    <span class="v-label" data-i18n="triage.spo2">SpO2</span>
                                    <span class="v-value">${clinical.vitals.spo2}%</span>
                                </div>
                                <div class="vital-item">
                                    <span class="v-label" data-i18n="triage.temp">Temp</span>
                                    <span class="v-value warning">${clinical.vitals.temperature_celsius}°C</span>
                                </div>
                            </div>
                            
                            <div class="ekg-container fragment delay-3">
                                <div class="ekg-line">
                                    <svg viewBox="0 0 100 40">
                                        <polyline points="0,20 20,20 25,10 30,35 35,5 40,20 100,20" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Right Column: History & Recommendation -->
                    <div class="triage-col">
                        <div class="glass-card fragment delay-4 conditions-card">
                            <h3 data-i18n="triage.allergies">Known Allergies</h3>
                            <ul class="alert-list">
                                ${clinical.allergies.map(a => `
                                    <li class="alert-item high">
                                        <span class="icon">⚠️</span> ${a.substance} (${a.reaction})
                                    </li>
                                `).join('')}
                            </ul>

                            <h3 data-i18n="triage.medications" style="margin-top: 1rem;">Current Medications</h3>
                            <ul class="pill-list">
                                ${clinical.current_medications.map(m => `
                                    <li class="pill-item">${m.name} ${m.dosage}</li>
                                `).join('')}
                            </ul>
                            
                            <h3 style="margin-top: 1rem; color: var(--text-secondary);">Medical History</h3>
                            <div style="font-size: 0.85rem; margin-top: var(--space-sm);">
                                <p><strong>Surgeries:</strong> ${clinical.past_surgeries.map(s => `${s.procedure} (${s.year})`).join(', ')}</p>
                                <p style="margin-top: 4px;"><strong>Family History:</strong> ${clinical.family_history.map(f => `${f.relation}: ${f.condition}`).join(', ')}</p>
                            </div>
                        </div>

                        <div class="glass-card fragment delay-5 recommendation-card mt-md alert-bg">
                            <h3 data-i18n="triage.recommendation">Agent Recommendation</h3>
                            <p>Primary Symptom: <strong style="color: var(--accent-cyan);">${risk.primary_symptom}</strong></p>
                            <p>Routing to: <strong>${risk.recommended_department}</strong></p>
                            
                            <button class="btn-primary" id="btn-proceed-nav" style="width: 100%; margin-top: var(--space-md);">
                                <span data-i18n="triage.proceed_btn">Proceed to Navigation</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <style>
                .triage-col { display: flex; flex-direction: column; }
                .mt-md { margin-top: var(--space-md); }
                
                .profile-header {
                    display: flex;
                    align-items: center;
                    gap: var(--space-md);
                }
                
                .avatar-ring {
                    width: 60px; height: 60px;
                    border-radius: 50%;
                    display: flex; justify-content: center; align-items: center;
                    font-size: 1.5rem; font-weight: bold;
                    background: rgba(255,255,255,0.1);
                    border: 2px solid var(--accent-cyan);
                    box-shadow: 0 0 15px var(--accent-glow);
                }
                .avatar-ring.yellow {
                    border-color: var(--status-yellow);
                    box-shadow: 0 0 15px rgba(255, 204, 0, 0.4);
                }
                
                .tags { display: flex; gap: var(--space-sm); margin-top: 4px; }
                .tag {
                    font-size: 0.75rem;
                    padding: 2px 8px;
                    background: rgba(255,255,255,0.1);
                    border-radius: var(--radius-pill);
                }

                .vitals-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: var(--space-md);
                    margin-top: var(--space-md);
                }
                .vital-item {
                    background: rgba(0,0,0,0.3);
                    padding: var(--space-sm) var(--space-md);
                    border-radius: var(--radius-sm);
                    display: flex; flex-direction: column;
                    border-left: 3px solid var(--accent-cyan);
                }
                .v-label { font-size: 0.8rem; color: var(--text-secondary); }
                .v-value { font-size: 1.5rem; font-weight: bold; font-family: var(--font-heading); }
                .v-value.warning { color: var(--status-yellow); }

                .alert-list { list-style: none; margin-top: var(--space-sm); }
                .alert-item {
                    background: rgba(255, 59, 48, 0.1);
                    border: 1px solid rgba(255, 59, 48, 0.3);
                    padding: var(--space-sm);
                    border-radius: var(--radius-sm);
                    margin-bottom: 4px;
                    font-size: 0.9rem;
                    display: flex; align-items: center; gap: 8px;
                }

                .pill-list {
                    list-style: none; margin-top: var(--space-sm);
                    display: flex; flex-wrap: wrap; gap: 8px;
                }
                .pill-item {
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    padding: 4px 10px;
                    border-radius: var(--radius-pill);
                    font-size: 0.85rem;
                }

                .alert-bg {
                    background: linear-gradient(135deg, rgba(42, 48, 80, 0.8) 0%, rgba(15, 20, 40, 0.9) 100%);
                    border-color: var(--accent-cyan);
                    box-shadow: 0 0 20px var(--accent-glow);
                }
            </style>
        `;

        this.container.insertAdjacentHTML('beforeend', html);
        this.element = document.getElementById('triage-view');

        this.bindEvents();
    }

    _calculateAge(dobString) {
        const diffMs = Date.now() - new Date(dobString).getTime();
        const ageDt = new Date(diffMs); 
        return Math.abs(ageDt.getUTCFullYear() - 1970);
    }

    bindEvents() {
        const btn = document.getElementById('btn-proceed-nav');
        if (btn) {
            btn.addEventListener('click', () => {
                this.surface.transitionTo('NAVIGATE');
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
