import { ScanView } from './views/scan-view.js';
import { TriageView } from './views/triage-view.js';
import { NavigateView } from './views/navigate-view.js';
import { ConsentView } from './views/consent-view.js';
import { HomeView } from './views/home-view.js';

/**
 * Care Surface
 * Manages the "Liquid Care Surface" state machine and dynamic view assembly.
 */
export class CareSurface {
    constructor(agent, i18n) {
        this.agent = agent;
        this.i18n = i18n;
        this.container = document.getElementById('surface-container');
        this.currentState = 'IDLE';
        this.currentView = null;
        
        // Views mapping
        this.views = {
            'HOME': HomeView,
            'IDLE': ScanView,
            'SCANNING': ScanView, // Same view, different state
            'TRIAGE': TriageView,
            'NAVIGATE': NavigateView,
            'CONSENT': ConsentView
        };

        this.appStateData = {
            abhaId: null,
            patientProfile: null,
            recommendedDepartment: null,
            hospitalStatus: null
        };
    }

    async init() {
        this._bindTabs();
        // Start with the HOME view
        await this.transitionTo('HOME');
    }

    _bindTabs() {
        const tabs = document.querySelectorAll('.nav-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const target = e.target.getAttribute('data-target');
                if (target !== this.currentState) {
                    this.transitionTo(target);
                }
            });
        });
    }

    _updateTabsUI(state) {
        const tabs = document.querySelectorAll('.nav-tab');
        tabs.forEach(tab => tab.classList.remove('active'));
        
        // If state is HOME, highlight HOME tab. Otherwise highlight IDLE (Care Surface)
        if (state === 'HOME') {
            document.querySelector('.nav-tab[data-target="HOME"]')?.classList.add('active');
        } else {
            document.querySelector('.nav-tab[data-target="IDLE"]')?.classList.add('active');
        }
    }

    /**
     * Transition the UI state to a new step in the patient journey.
     */
    async transitionTo(newState, data = {}) {
        console.log(`[Care Surface] Transitioning from ${this.currentState} to ${newState}`);
        
        // 1. Disassemble current view if it exists
        if (this.currentView) {
            await this.currentView.disassemble();
            this.container.innerHTML = ''; // Clear DOM
        }

        this.currentState = newState;
        this._updateTabsUI(newState);
        Object.assign(this.appStateData, data); // Merge new data

        // 2. Perform MCP tool discovery/invocation based on the new state requirements
        await this._handleStateLogic(newState);

        // 3. Assemble new view
        const ViewClass = this.views[newState];
        if (!ViewClass) {
            console.error(`[Care Surface] No view mapped for state: ${newState}`);
            return;
        }

        this.currentView = new ViewClass(this.container, this, this.appStateData, this.i18n);
        this.currentView.render();
        this.i18n.updateDOM(this.container); // Apply translations to newly rendered elements
        await this.currentView.assemble();
    }

    async _handleStateLogic(state) {
        switch(state) {
            case 'HOME':
                // Reset state
                this.appStateData = {};
                break;
                
            case 'IDLE':
                // Reset state
                this.appStateData = {};
                break;
                
            case 'SCANNING':
                // Simulate processing the scan
                await new Promise(r => setTimeout(r, 1000));
                
                // Discover ABHA tools
                await this.agent.discoverTools('abha');
                
                // Fetch patient profile
                const profile = await this.agent.invokeTool('get_patient_profile', { abha_id: '12-3456-7890-1234' });
                this.appStateData.patientProfile = profile;
                this.appStateData.abhaId = profile.profile.abha_number;
                
                // Automatically transition to Triage after scan logic completes
                this.transitionTo('TRIAGE');
                break;

            case 'TRIAGE':
                // Discover UHI to get recommendations based on triage
                await this.agent.discoverTools('uhi');
                
                const recDept = this.appStateData.patientProfile.risk_assessment.recommended_department;
                const services = await this.agent.invokeTool('search_services', { department: recDept });
                this.appStateData.recommendedDepartment = services;
                break;

            case 'NAVIGATE':
                // Discover Inventory to get bed availability and locations
                await this.agent.discoverTools('inventory');
                const inventory = await this.agent.invokeTool('get_hospital_status', { hospital_id: 'HOSP-001' });
                this.appStateData.hospitalStatus = inventory;
                break;
                
            case 'CONSENT':
                // Final step, data already gathered
                break;
        }
    }
}
