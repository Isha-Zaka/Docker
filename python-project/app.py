import json
import os
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlparse


PRODUCTS = [
    {
        "id": 1,
        "name": "Wireless Keyboard",
        "price": 49.99,
        "in_stock": True,
    },
    {
        "id": 2,
        "name": "USB-C Hub",
        "price": 34.99,
        "in_stock": True,
    },
    {
        "id": 3,
        "name": "Laptop Stand",
        "price": 29.99,
        "in_stock": False,
    },
]


class APIHandler(BaseHTTPRequestHandler):

    def send_json_response(self, data, status_code=200):
        response = json.dumps(data).encode("utf-8")

        self.send_response(status_code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(response)))
        self.end_headers()

        self.wfile.write(response)

    def do_GET(self):
        path = urlparse(self.path).path

        if path == "/":
            self.send_json_response(
                {
                    "message": "Pure Python backend is running!",
                    "endpoints": [
                        "/health",
                        "/api/products",
                    ],
                }
            )

        elif path == "/health":
            self.send_json_response(
                {
                    "status": "healthy",
                }
            )

        elif path == "/api/products":
            self.send_json_response(
                {
                    "count": len(PRODUCTS),
                    "products": PRODUCTS,
                }
            )

        else:
            self.send_json_response(
                {
                    "error": "Route not found",
                },
                status_code=404,
            )


PORT = int(os.getenv("PORT", "8000"))

server = HTTPServer(("0.0.0.0", PORT), APIHandler)

print(f"Server is running on port {PORT}")

server.serve_forever()