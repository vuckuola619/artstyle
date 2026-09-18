"""
ArtStyle Studio — Local Development Server
Provides a lightweight Flask server for serving the ArtStyle Studio SPA
and optional backend utilities.
"""

from typing import Dict, Any, List
import os
from flask import Flask, send_from_directory, jsonify, Response

app = Flask(__name__, static_folder=".", static_url_path="")

@app.route("/")
def index() -> Response:
    """Serve the primary ArtStyle Studio single-page application."""
    return send_from_directory(".", "index.html")

@app.route("/<path:path>")
def static_files(path: str) -> Response:
    """Serve static asset files (scripts, styles, thumbnails)."""
    return send_from_directory(".", path)

@app.route("/api/health")
def health() -> Response:
    """Health check endpoint."""
    return jsonify({
        "status": "online",
        "app": "ArtStyle Studio",
        "engine": "Canvas 2D Procedural Engine",
        "version": "1.0.0"
    })

@app.route("/api/styles")
def get_styles() -> Response:
    """List available visual style engines."""
    styles: List[Dict[str, Any]] = [
        {"id": "anthropic", "name": "Anthropic Algorithmic", "layers": 3},
        {"id": "lithograph", "name": "19th C. Natural History Lithograph", "layers": 2},
        {"id": "storybook", "name": "Cute Storybook & TikTok", "layers": 2},
        {"id": "ukiyo_e", "name": "Japanese Ukiyo-e Woodblock", "layers": 2},
        {"id": "blueprint", "name": "Technical Blueprint CAD", "layers": 2},
        {"id": "linocut", "name": "Monochrome Linocut", "layers": 1}
    ]
    return jsonify({"styles": styles})

if __name__ == "__main__":
    import sys
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    port: int = int(os.environ.get("PORT", 8080))
    print(f"[*] ArtStyle Studio running at: http://localhost:{port}")
    app.run(host="0.0.0.0", port=port, debug=False)
