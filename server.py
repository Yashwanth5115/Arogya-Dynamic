"""
Arogya-Dynamic Backend Server
Serves static files and proxies Gemini API calls securely.
"""
import http.server
import json
import os
import urllib.request
import urllib.error

PORT = 8080
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")
GEMINI_MODEL = "gemini-2.0-flash"
GEMINI_URL = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent"

# Try to load from .env file
env_path = os.path.join(os.path.dirname(__file__), ".env")
if os.path.exists(env_path):
    with open(env_path) as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                key, val = line.split("=", 1)
                if key.strip() == "GEMINI_API_KEY" and val.strip() != "your_gemini_api_key_here":
                    GEMINI_API_KEY = val.strip()


class ArogyaHandler(http.server.SimpleHTTPRequestHandler):
    """Custom handler that serves static files and handles API routes."""

    def do_POST(self):
        if self.path == "/api/chat":
            self._handle_chat()
        elif self.path == "/api/tts":
            self._handle_tts_info()
        else:
            self.send_error(404, "Not Found")

    def do_GET(self):
        if self.path == "/api/health":
            self._send_json({"status": "ok", "gemini": bool(GEMINI_API_KEY)})
        else:
            super().do_GET()

    def _handle_chat(self):
        try:
            length = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(length)) if length else {}
            message = body.get("message", "")
            context = body.get("context", "home")
            history = body.get("history", [])

            if not GEMINI_API_KEY:
                self._send_json({"reply": None, "error": "No API key configured"})
                return

            system_prompt = f"""You are an AI Care Assistant for Arogya-Dynamic, a hospital patient assistance platform in India. 
You help patients navigate the hospital, understand their medical journey, and answer health-related questions.
Be concise (max 3 sentences), warm, professional, and helpful. Use simple language.
The patient is currently on the "{context}" page of the application.
If asked about specific medical advice, remind them to consult their doctor."""

            contents = []
            for h in history[-6:]:
                contents.append({"role": h["role"], "parts": [{"text": h["text"]}]})
            contents.append({"role": "user", "parts": [{"text": message}]})

            payload = json.dumps({
                "system_instruction": {"parts": [{"text": system_prompt}]},
                "contents": contents,
                "generationConfig": {"maxOutputTokens": 200, "temperature": 0.7}
            }).encode()

            url = f"{GEMINI_URL}?key={GEMINI_API_KEY}"
            req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"})
            
            with urllib.request.urlopen(req, timeout=10) as resp:
                data = json.loads(resp.read())
                reply = data.get("candidates", [{}])[0].get("content", {}).get("parts", [{}])[0].get("text", "")
                self._send_json({"reply": reply})

        except urllib.error.HTTPError as e:
            error_body = e.read().decode() if e.fp else str(e)
            print(f"[Gemini Error] {e.code}: {error_body}")
            self._send_json({"reply": None, "error": f"Gemini API error: {e.code}"})
        except Exception as e:
            print(f"[Server Error] {e}")
            self._send_json({"reply": None, "error": str(e)})

    def _handle_tts_info(self):
        self._send_json({"engine": "browser", "note": "Uses Web Speech API"})

    def _send_json(self, data):
        body = json.dumps(data).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", len(body))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def log_message(self, format, *args):
        print(f"[{self.log_date_time_string()}] {format % args}")


if __name__ == "__main__":
    print(f"\n{'='*50}")
    print(f"  Arogya-Dynamic Server")
    print(f"  http://localhost:{PORT}")
    print(f"  Gemini API: {'Configured ✓' if GEMINI_API_KEY else 'Not configured (using local fallback)'}")
    print(f"{'='*50}\n")
    
    server = http.server.HTTPServer(("", PORT), ArogyaHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        server.server_close()
