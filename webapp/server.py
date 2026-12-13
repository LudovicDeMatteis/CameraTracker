#!/usr/bin/env python3
"""
Simple HTTP Server for CameraTracker WebApp.
Designed for easy execution in WSL / Linux.
"""
import http.server
import socketserver
import os

PORT = 8000
DIRECTORY = os.path.dirname(os.path.realpath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

if __name__ == "__main__":
    os.chdir(DIRECTORY)
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print("==================================================")
        print("CameraTracker WebApp Server Running")
        print(f"Local Browser (PC): http://localhost:{PORT}")
        print("--------------------------------------------------")
        print("MOBILE PHONE SETUP (HTTPS required by browsers):")
        print("Run in a 2nd terminal tab to generate phone link:")
        print(f"  npx localtunnel --port {PORT}")
        print("==================================================")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
