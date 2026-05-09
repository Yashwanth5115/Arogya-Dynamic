/**
 * MCP Agent Simulator
 * Simulates Model Context Protocol tool discovery and invocation for local JSON files.
 */

export class MCPAgent {
    constructor() {
        this.toolRegistry = new Map();
        this.eventTarget = new EventTarget();
        this.isConnected = false;
    }

    /**
     * Subscribe to agent events (toolDiscovered, connectionStatus)
     */
    addEventListener(event, callback) {
        this.eventTarget.addEventListener(event, callback);
    }

    /**
     * Dispatch an event
     */
    _dispatch(eventName, detail) {
        const event = new CustomEvent(eventName, { detail });
        this.eventTarget.dispatchEvent(event);
    }

    /**
     * Initialize connection to MCP servers (simulated)
     */
    async connect() {
        console.log("[MCP Agent] Initializing connection to local servers...");
        this.isConnected = true;
        this._dispatch('connectionStatus', { status: 'connected' });
        
        // We don't discover everything immediately. Tools are discovered
        // right before they are needed to simulate the dynamic nature.
    }

    /**
     * Simulates discovering tools from a specific server
     * @param {string} serverName - The name of the server to connect to
     */
    async discoverTools(serverName) {
        if (!this.isConnected) throw new Error("Agent not connected.");

        this._dispatch('agentLog', `Initiating MCP discovery protocol for Node: [${serverName.toUpperCase()}]...`);
        console.log(`[MCP Agent] Sending tools/list request to ${serverName}...`);
        
        // Simulate network latency
        await this._delay(800);

        let tools = [];

        switch (serverName) {
            case 'abha':
                this._dispatch('agentLog', `Handshake successful. Fetching FHIR R4 schemas from ABHA sandbox.`);
                tools = [{
                    name: 'get_patient_profile',
                    description: 'Retrieve ABHA patient profile, vitals, and history.',
                    schema: { type: 'object', properties: { abha_id: { type: 'string' } } },
                    executor: async () => await this._fetchJson('data/abha-records.json')
                }];
                break;
            case 'uhi':
                this._dispatch('agentLog', `Connecting to Unified Health Interface network for routing...`);
                tools = [{
                    name: 'search_services',
                    description: 'Search for available doctors and departments via UHI.',
                    schema: { type: 'object', properties: { department: { type: 'string' } } },
                    executor: async () => await this._fetchJson('data/uhi-services.json')
                }];
                break;
            case 'inventory':
                this._dispatch('agentLog', `Accessing Hospital Information Management System (HIMS) inventory...`);
                tools = [{
                    name: 'get_hospital_status',
                    description: 'Get real-time bed availability and equipment status.',
                    schema: { type: 'object', properties: { hospital_id: { type: 'string' } } },
                    executor: async () => await this._fetchJson('data/hospital-inventory.json')
                }];
                break;
            default:
                throw new Error(`Unknown MCP Server: ${serverName}`);
        }

        // Register tools
        tools.forEach(tool => {
            this.toolRegistry.set(tool.name, tool);
            this._dispatch('agentLog', `Tool discovered: <span style="color:var(--accent-cyan)">${tool.name}</span>`);
            console.log(`[MCP Agent] Discovered tool: ${tool.name}`);
            this._dispatch('toolDiscovered', { server: serverName, tool: tool.name });
            
            // Update UI indicator
            const indicator = document.getElementById(`status-${serverName === 'inventory' ? 'hims' : serverName}`);
            if (indicator) indicator.classList.add('active');
        });

        return tools;
    }

    /**
     * Invoke a discovered tool
     */
    async invokeTool(toolName, params = {}) {
        const tool = this.toolRegistry.get(toolName);
        if (!tool) {
            throw new Error(`Tool ${toolName} not found. Did you discover it first?`);
        }

        this._dispatch('agentLog', `Executing tool <span style="color:var(--status-yellow)">${toolName}</span> with payload: ${JSON.stringify(params)}`);
        console.log(`[MCP Agent] Invoking tool: ${toolName}`, params);
        
        // Simulate processing time
        await this._delay(500);
        
        try {
            const result = await tool.executor(params);
            this._dispatch('agentLog', `Execution successful. Payload size: ${JSON.stringify(result).length} bytes.`);
            console.log(`[MCP Agent] Tool ${toolName} execution successful.`);
            return result;
        } catch (error) {
            this._dispatch('agentLog', `<span style="color:var(--status-red)">Execution failed: ${error.message}</span>`);
            console.error(`[MCP Agent] Tool execution failed:`, error);
            throw error;
        }
    }

    // --- Helpers ---

    async _fetchJson(url) {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
        return await response.json();
    }

    _delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
