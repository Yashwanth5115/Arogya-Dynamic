/**
 * Copilot Widget
 * A floating UI element that simulates the agent's internal reasoning and logs.
 */

export class CopilotWidget {
    constructor(agent) {
        this.agent = agent;
        this.container = document.getElementById('copilot-container');
        this.logArea = document.getElementById('copilot-logs');
        this.isOpen = false;
        
        this.init();
    }

    init() {
        // Toggle open/close
        const header = document.querySelector('.copilot-header');
        if (header) {
            header.addEventListener('click', () => this.toggle());
        }

        // Listen for agent logs
        this.agent.addEventListener('agentLog', (e) => {
            this.addLog(e.detail);
            if (!this.isOpen) {
                // Auto-open on activity
                this.toggle(true);
            }
        });

        // Add initial boot log
        setTimeout(() => {
            this.addLog("Copilot Agent initialized. Awaiting context...");
        }, 1000);
    }

    toggle(forceState = null) {
        this.isOpen = forceState !== null ? forceState : !this.isOpen;
        if (this.isOpen) {
            this.container.classList.add('open');
        } else {
            this.container.classList.remove('open');
        }
    }

    addLog(htmlMessage) {
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        
        const timestamp = new Date().toISOString().substring(11, 19);
        entry.innerHTML = `<span class="log-time">[${timestamp}]</span> ${htmlMessage}`;
        
        this.logArea.appendChild(entry);
        
        // Auto scroll to bottom
        this.logArea.scrollTop = this.logArea.scrollHeight;
    }
}
