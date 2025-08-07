from flask import Flask
from flask_cors import CORS

# Initialize the Flask application
app = Flask(__name__)
# Enable CORS to allow the frontend to make requests to this backend
CORS(app)

@app.route("/api/data")
def get_data():
    """
    This is a simple API endpoint that returns a JSON message.
    """
    return {
        "message": "Hello from the Python Flask Backend! 🐍"
    }

# Run the app on port 5000 and make it accessible from any IP address
if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5000)