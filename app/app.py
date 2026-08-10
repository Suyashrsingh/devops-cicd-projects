import json
import os
import socket
import platform
from datetime import datetime

from flask import Flask, jsonify, render_template

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DEPLOYMENT_FILE = os.path.join(BASE_DIR, "deployment.json")


def load_deployment():
    try:
        with open(DEPLOYMENT_FILE, "r") as file:
            return json.load(file)
    except Exception:
        return {}


@app.route("/")
def index():

    deployment = load_deployment()

    deployment["hostname"] = socket.gethostname()
    deployment["python_version"] = platform.python_version()
    deployment["os"] = platform.system() + " " + platform.release()
    deployment["current_time"] = datetime.now().strftime("%d %B %Y %I:%M:%S %p")

    return render_template(
        "index.html",
        deployment=deployment
    )


@app.route("/health")
def health():

    return jsonify({
        "status": "UP",
        "application": "CloudDeploy",
        "time": datetime.utcnow().isoformat()
    })


@app.route("/api/deployment")
def deployment():

    data = load_deployment()

    data["hostname"] = socket.gethostname()
    data["python_version"] = platform.python_version()
    data["os"] = platform.system()

    return jsonify(data)


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )