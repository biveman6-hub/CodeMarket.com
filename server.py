import http.server
import socketserver
import webbrowser
import os
import time
import json
from collections import defaultdict

PORT = 8081
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

# ============================================================
# АНТИ-DDOS И RATE-LIMITING КОНФИГУРАЦИЯ
# ============================================================
RATE_LIMIT_WINDOW_SECONDS = 5.0
MAX_REQUESTS_PER_WINDOW = 30
BAN_THRESHOLD_REQUESTS = 75
BAN_DURATION_SECONDS = 300.0  # 5 минут бана при агрессивной атаке

# Хранилище запросов: IP -> [timestamp1, timestamp2, ...]
ip_request_history = defaultdict(list)
# Список заблокированных IP: IP -> ban_until_timestamp
banned_ips = {}

# Список подозрительных сигнатур User-Agent (DDoS & сканеры)
MALICIOUS_BOT_SIGNATURES = [
    'sqlmap', 'nikto', 'masscan', 'nmap', 'havij', 'acunetix', 
    'burpcollaborator', 'w加加', 'dirbuster', 'hydra', 'gobuster'
]

class ProtectedHTTPHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def handle_one_request(self):
        """Устанавливаем таймаут сокета для защиты от Slowloris атак"""
        try:
            if hasattr(self, 'connection') and self.connection:
                self.connection.settimeout(4.0)
            super().handle_one_request()
        except (TimeoutError, ConnectionResetError, BrokenPipeError):
            pass

    def check_ddos_protection(self):
        """Проверка IP-адреса на превышение лимитов и признаки DDoS"""
        client_ip = self.client_address[0]
        now = time.time()

        # 1. Проверка активного бана IP
        if client_ip in banned_ips:
            if now < banned_ips[client_ip]:
                remaining = int(banned_ips[client_ip] - now)
                self.send_error_response(403, "Access Denied: IP Banned", f"Your IP is temporarily banned due to attack patterns. Try again in {remaining}s.")
                return False
            else:
                del banned_ips[client_ip]

        # 2. Проверка User-Agent на вредоносные боты
        user_agent = self.headers.get('User-Agent', '').lower()
        for bot_sig in MALICIOUS_BOT_SIGNATURES:
            if bot_sig in user_agent:
                self.send_error_response(403, "Access Denied: Malicious Bot Detected", "Your User-Agent was identified as an automated scanner.")
                return False

        # 3. Скользящее окно запросов (Sliding Window Rate Limiter)
        history = ip_request_history[client_ip]
        # Очищаем старые записи
        history = [t for t in history if now - t < RATE_LIMIT_WINDOW_SECONDS]
        history.append(now)
        ip_request_history[client_ip] = history

        # Проверка на агрессивный флуд (бан)
        if len(history) > BAN_THRESHOLD_REQUESTS:
            banned_ips[client_ip] = now + BAN_DURATION_SECONDS
            print(f"[SHIELD ALERT] IP {client_ip} BANNED for {BAN_DURATION_SECONDS}s due to aggressive flood!")
            self.send_error_response(403, "Access Denied: Flood Attack Detected", "IP banned for excessive requests.")
            return False

        # Проверка на превышение лимита (HTTP 429)
        if len(history) > MAX_REQUESTS_PER_WINDOW:
            print(f"[SHIELD WARNING] Rate limit exceeded by IP: {client_ip}")
            self.send_rate_limit_response()
            return False

        return True

    def send_rate_limit_response(self):
        """Отправка ответа 429 Too Many Requests с заголовками безопасности"""
        self.send_response(429)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Retry-After', '5')
        self.inject_security_headers()
        payload = json.dumps({
            "status": 429,
            "error": "Too Many Requests",
            "message": "DDoS Protection Shield Active. Please slow down.",
            "retry_after": 5
        }).encode('utf-8')
        self.send_header('Content-Length', str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def send_error_response(self, code, title, message):
        """Безопасный JSON ответ об ошибке"""
        self.send_response(code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.inject_security_headers()
        payload = json.dumps({
            "status": code,
            "error": title,
            "message": message
        }).encode('utf-8')
        self.send_header('Content-Length', str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def inject_security_headers(self):
        """Инъекция обязательных заголовков защиты от XSS, Clickjacking и MIME-sniffing"""
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('X-Frame-Options', 'SAMEORIGIN')
        self.send_header('X-XSS-Protection', '1; mode=block')
        self.send_header('Referrer-Policy', 'strict-origin-when-cross-origin')
        self.send_header('Permissions-Policy', 'geolocation=(), microphone=(), camera=()')
        self.send_header('Cache-Control', 'public, max-age=300')

    def end_headers(self):
        self.inject_security_headers()
        super().end_headers()

    def do_GET(self):
        if not self.check_ddos_protection():
            return
        super().do_GET()

    def do_HEAD(self):
        if not self.check_ddos_protection():
            return
        super().do_HEAD()

    def do_POST(self):
        if not self.check_ddos_protection():
            return
        # Для POST запросов отдаем статус ок
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.end_headers()
        self.wfile.write(b'{"status": "ok"}')

class ThreadedHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    """Многопоточный сервер для параллельной обработки запросов без зависаний"""
    daemon_threads = True

def main():
    os.chdir(DIRECTORY)
    with ThreadedHTTPServer(("", PORT), ProtectedHTTPHandler) as httpd:
        url = f"http://localhost:{PORT}/index.html"
        print("=" * 65)
        print("   🛡️ MARLESSO & IACUB STUDIO — PROTECTED SERVER")
        print("   Встроенная защита: Anti-DDoS, Rate-Limiting, Slowloris Shield")
        print("=" * 65)
        print(f"   Сайт доступен: {url}")
        print(f"   Лимит: {MAX_REQUESTS_PER_WINDOW} req / {RATE_LIMIT_WINDOW_SECONDS}s на IP")
        print("   Нажмите Ctrl+C для завершения.")
        print("=" * 65)
        webbrowser.open(url)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nСервер штатно остановлен.")

if __name__ == "__main__":
    main()
