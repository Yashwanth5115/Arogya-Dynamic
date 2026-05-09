// AI Care Agent with Backend Gemini Integration
import { patient, appointment, journeySteps, queueData, labReports } from './mock-data.js';

export class AIAgent {
    constructor() {
        this.panel = document.getElementById('ai-panel');
        this.messages = document.getElementById('ai-panel-messages');
        this.input = document.getElementById('ai-input');
        this.sendBtn = document.getElementById('ai-send-btn');
        this.toggleBtn = document.getElementById('ai-toggle-btn');
        this.closeBtn = document.getElementById('ai-panel-close');
        this.isOpen = false;
        this.context = 'home';
        this.patientHistory = [];
        this.chatHistory = [];
        this.backendAvailable = false;

        this.init();
    }

    async init() {
        this.toggleBtn?.addEventListener('click', () => this.toggle());
        this.closeBtn?.addEventListener('click', () => this.toggle(false));
        this.sendBtn?.addEventListener('click', () => this.handleSend());
        this.input?.addEventListener('keydown', e => { if (e.key === 'Enter') this.handleSend(); });

        // Check backend health
        try {
            const res = await fetch('/api/health');
            const data = await res.json();
            this.backendAvailable = data.gemini;
            console.log('[AI Agent] Backend Gemini:', this.backendAvailable ? 'Connected ✓' : 'Not configured');
        } catch { this.backendAvailable = false; }

        setTimeout(() => {
            const greeting = `Hello ${patient.name}! I'm your AI Care Assistant. Ask me anything.`;
            this.addBotMessage(greeting);
            this.trackEvent('session_start', 'Patient session started');
        }, 600);
    }

    toggle(forceState = null) {
        this.isOpen = forceState !== null ? forceState : !this.isOpen;
        this.panel.classList.toggle('open', this.isOpen);
        if (this.isOpen && typeof lucide !== 'undefined') {
            setTimeout(() => lucide.createIcons(), 50);
        }
    }

    setContext(page) {
        this.context = page;
        const msgs = {
            home: `You're on the Home dashboard. Your next appointment is with ${appointment.doctor} at ${appointment.time}.`,
            checkin: `Ready to check in? Scan your ABHA QR code or tap the button.`,
            journey: `Tracking your journey — you're at the "${this.getCurrentStep()}" step.`,
            navigate: `Destination: ${appointment.department}, ${appointment.room}. About 3 minutes walk.`,
            records: `${labReports.filter(r => r.status === 'Ready').length} lab reports are ready to view.`,
            queue: `Your token is ${queueData.token}. You're number ${queueData.position} in queue, about ${queueData.estimatedWait} minutes wait.`
        };
        if (msgs[page]) {
            this.addBotMessage(msgs[page]);
        }
    }

    getCurrentStep() {
        return (journeySteps.find(s => s.status === 'active') || {}).label || 'Check-In';
    }

    async handleSend() {
        const text = this.input.value.trim();
        if (!text) return;
        this.addUserMessage(text);
        this.input.value = '';
        this.trackEvent('user_query', text);

        const typing = this.addTypingIndicator();

        if (this.backendAvailable) {
            await this.queryBackend(text, typing);
        } else {
            setTimeout(() => { typing.remove(); this.respondLocal(text); }, 500);
        }
    }

    async queryBackend(text, typingEl) {
        try {
            this.chatHistory.push({ role: 'user', text });
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: text,
                    context: this.context,
                    history: this.chatHistory.slice(-6)
                })
            });
            const data = await res.json();
            typingEl.remove();

            if (data.reply) {
                this.chatHistory.push({ role: 'model', text: data.reply });
                this.addBotMessage(data.reply);
            } else {
                this.respondLocal(text);
            }
        } catch {
            typingEl.remove();
            this.respondLocal(text);
        }
    }

    respondLocal(text) {
        const l = text.toLowerCase();
        let reply;
        if (l.includes('appointment') || l.includes('doctor'))
            reply = `Your appointment is with ${appointment.doctor} in ${appointment.department} at ${appointment.time}, ${appointment.room}.`;
        else if (l.includes('report') || l.includes('lab') || l.includes('test'))
            reply = `Lab reports: ${labReports.map(r => `${r.test} is ${r.status}`).join('. ')}.`;
        else if (l.includes('queue') || l.includes('wait') || l.includes('token'))
            reply = `Your token is ${queueData.token}. You're number ${queueData.position} in queue. Estimated wait is ${queueData.estimatedWait} minutes.`;
        else if (l.includes('medicine') || l.includes('medication'))
            reply = `Your medications: ${patient.medications.map(m => `${m.name} ${m.dosage}, ${m.frequency}`).join('. ')}.`;
        else if (l.includes('vital') || l.includes('bp') || l.includes('pressure'))
            reply = `Your vitals: Blood Pressure ${patient.vitals.bp}, Heart Rate ${patient.vitals.heartRate} bpm, Temperature ${patient.vitals.temperature} degrees, SpO2 ${patient.vitals.spo2} percent.`;
        else if (l.includes('where') || l.includes('navigate') || l.includes('direction') || l.includes('find'))
            reply = `To reach ${appointment.department}: take the elevator to Floor 2, turn right, it's the 4th door on the left. About 3 minutes walk.`;
        else if (l.includes('help') || l.includes('what can'))
            reply = `I can help with: appointments, lab reports, medications, hospital navigation, queue status, and your vitals. Just ask!`;
        else
            reply = `I can help with appointments, lab reports, medications, queue status, and navigation. What would you like to know?`;
        
        this.addBotMessage(reply);
    }

    trackEvent(type, detail) {
        this.patientHistory.push({ timestamp: new Date().toISOString(), type, detail, context: this.context });
    }

    addTypingIndicator() {
        const el = document.createElement('div');
        el.className = 'ai-msg bot typing';
        el.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
        this.messages.appendChild(el);
        this.messages.scrollTop = this.messages.scrollHeight;
        return el;
    }

    addBotMessage(text) {
        const el = document.createElement('div');
        el.className = 'ai-msg bot';
        el.textContent = text;
        this.messages.appendChild(el);
        this.messages.scrollTop = this.messages.scrollHeight;
    }

    addUserMessage(text) {
        const el = document.createElement('div');
        el.className = 'ai-msg user';
        el.textContent = text;
        this.messages.appendChild(el);
        this.messages.scrollTop = this.messages.scrollHeight;
    }
}
