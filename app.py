from flask import Flask, jsonify
from scraper import get_top_scorers

app = Flask(__name__)

@app.route('/')
def home():
    return "Football Goalscorer API is running"

@app.route('/scorers')
def scorers():
    data = get_top_scorers()
    return jsonify(data)

if __name__ == "__main__":
    app.run(debug=True)
