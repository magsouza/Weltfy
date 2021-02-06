from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
app.secret_key = "lalalala"
app.config["CORS_HEADERS"] = "Content-Type"
CORS(app)

from routes import *

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0')
