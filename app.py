import sqlite3
from flask import Flask, render_template, request, jsonify, session

app = Flask(__name__)
app.secret_key = 'supersecretkey'

# Initialize database
def init_db():
    conn = sqlite3.connect('highscores.db')
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS highscores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        score INTEGER NOT NULL
    )''')
    conn.commit()
    conn.close()

init_db()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/score', methods=['POST'])
def submit_score():
    data = request.get_json()
    name = data.get('name', 'AAA')
    score = data.get('score', 0)
    conn = sqlite3.connect('highscores.db')
    c = conn.cursor()
    c.execute('INSERT INTO highscores (name, score) VALUES (?, ?)', (name, score))
    conn.commit()
    conn.close()
    return jsonify({'status': 'ok'})

@app.route('/leaderboard')
def leaderboard():
    conn = sqlite3.connect('highscores.db')
    c = conn.cursor()
    c.execute('SELECT name, score FROM highscores ORDER BY score DESC LIMIT 10')
    rows = c.fetchall()
    conn.close()
    return jsonify(rows)

if __name__ == '__main__':
    app.run(debug=True)
# nudge
