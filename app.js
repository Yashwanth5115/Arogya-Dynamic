// Arogya-Dynamic — Main Application
import { renderHome } from './pages/home.js';
import { renderCheckin, initCheckin } from './pages/checkin.js';
import { renderJourney } from './pages/journey.js';
import { renderNavigate } from './pages/navigate.js';
import { renderRecords, initRecords } from './pages/records.js';
import { renderQueue } from './pages/queue.js';
import { AIAgent } from './ai-agent.js';

class App {
    constructor() {
        this.currentPage = 'home';
        this.pageContent = document.getElementById('page-content');
        this.aiAgent = null;
    }

    init() {
        // Initialize Lucide icons
        if (typeof lucide !== 'undefined') lucide.createIcons();

        // Initialize AI Agent
        this.aiAgent = new AIAgent();

        // Sidebar navigation
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', () => this.navigate(btn.dataset.page));
        });

        // Mobile menu toggle
        const menuToggle = document.getElementById('menu-toggle');
        const sidebar = document.getElementById('sidebar');
        menuToggle?.addEventListener('click', () => sidebar.classList.toggle('open'));

        // Consent modal
        this.initConsentModal();

        // Search bar navigation
        const searchInput = document.getElementById('header-search-input');
        if (searchInput) {
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    const val = searchInput.value.toLowerCase();
                    if (val.includes('queue')) this.navigate('queue');
                    else if (val.includes('record') || val.includes('lab') || val.includes('report') || val.includes('prescription')) this.navigate('records');
                    else if (val.includes('navigate') || val.includes('map') || val.includes('direction') || val.includes('cardiology')) this.navigate('navigate');
                    else if (val.includes('journey') || val.includes('status')) this.navigate('journey');
                    else if (val.includes('check')) this.navigate('checkin');
                    else this.navigate('home');
                    searchInput.value = '';
                }
            });
        }

        // Load home page
        this.navigate('home');
    }

    navigate(page) {
        this.currentPage = page;

        // Update active nav
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        document.querySelector(`.nav-item[data-page="${page}"]`)?.classList.add('active');

        // Close mobile sidebar
        document.getElementById('sidebar')?.classList.remove('open');

        // Render page
        const renderers = {
            home: renderHome,
            checkin: renderCheckin,
            journey: renderJourney,
            navigate: renderNavigate,
            records: renderRecords,
            queue: renderQueue
        };

        if (renderers[page]) {
            this.pageContent.innerHTML = renderers[page]();
            if (typeof lucide !== 'undefined') lucide.createIcons();

            // Page-specific init
            if (page === 'checkin') initCheckin();
            if (page === 'records') initRecords();

            // Update AI context
            this.aiAgent?.setContext(page);
        }

        // Bind any in-page navigation buttons
        this.pageContent.querySelectorAll('[data-page]').forEach(btn => {
            btn.addEventListener('click', () => this.navigate(btn.dataset.page));
        });

        // Bind consent triggers
        this.pageContent.querySelectorAll('.consent-trigger').forEach(btn => {
            btn.addEventListener('click', () => this.showConsent(btn.dataset.type));
        });
    }

    initConsentModal() {
        const overlay = document.getElementById('consent-modal');
        const close = document.getElementById('consent-modal-close');
        const deny = document.getElementById('consent-deny');
        const allow = document.getElementById('consent-allow');

        [close, deny].forEach(el => el?.addEventListener('click', () => overlay.style.display = 'none'));
        allow?.addEventListener('click', () => {
            overlay.style.display = 'none';
            this.aiAgent?.trackEvent('consent_granted', 'Patient granted data sharing');
        });
    }

    showConsent(type) {
        const modal = document.getElementById('consent-modal');
        const body = document.getElementById('consent-modal-body');
        body.innerHTML = `
            <p style="margin-bottom:16px">You are about to share your ${type === 'lab' ? 'lab report' : 'medical data'} with your consulting doctor. This access is temporary and will be revoked after your visit.</p>
            <div class="consent-row">
                <div><div class="consent-label">Share Lab Reports</div><div class="consent-desc">Allow doctor to view test results</div></div>
                <button class="toggle-switch on" onclick="this.classList.toggle('on')"></button>
            </div>
            <div class="consent-row">
                <div><div class="consent-label">Share Prescriptions</div><div class="consent-desc">Allow access to medication history</div></div>
                <button class="toggle-switch on" onclick="this.classList.toggle('on')"></button>
            </div>
            <div class="consent-row">
                <div><div class="consent-label">Share Visit History</div><div class="consent-desc">Allow access to past visit records</div></div>
                <button class="toggle-switch" onclick="this.classList.toggle('on')"></button>
            </div>
        `;
        modal.style.display = 'flex';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
});
