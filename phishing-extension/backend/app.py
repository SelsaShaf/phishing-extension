import re
import joblib
import requests
from dotenv import load_dotenv
from flask import Flask, request, jsonify
from preprocessing import clean_url, clean_email
from llm import analyze

load_dotenv()
app = Flask(__name__)

# load model
model_url = joblib.load('model/model_url.pkl')
model_email = joblib.load('model/model_email.pkl')

# get page content
def get_content(url):
    try:
        html = requests.get(url, timeout=5, headers={'User-Agent': 'Mozilla/5.0'}).text
        html = re.sub(r'(?s)<(script|style).*?</\1>', ' ', html)
        text = re.sub(r'<[^>]+>', ' ', html)
        return ' '.join(text.split())[:3000]
    except requests.RequestException:
        return 'Halaman tidak dapat diakses'

# combine naive bayes and llm
def decide(probability, verdict):
    if probability >= 0.9:
        return True
    if verdict is None:
        return probability >= 0.5
    return verdict == 'phishing'

def make_result(model, text, kind, data):
    probability = float(model.predict_proba([text])[0][1])
    verdict, reason = analyze(kind, data, probability)
    return jsonify({
        'naive_bayes': 'Phishing' if probability >= 0.5 else 'Aman',
        'probability': round(probability * 100, 2),
        'llm': reason,
        'blocked': decide(probability, verdict)
    })

@app.post('/check_url')
def check_url():
    url = request.json['url']
    data = {'url': url, 'isi_halaman': get_content(url)}
    return make_result(model_url, clean_url(url), 'halaman web', data)

@app.post('/check_email')
def check_email():
    email = request.json
    text = f"{email['sender']} {email['subject']} {email['body']}"
    data = {'pengirim': email['sender'], 'subjek': email['subject'], 'isi': email['body'][:3000]}
    return make_result(model_email, clean_email(text), 'email', data)

if __name__ == '__main__':
    app.run(port=5000)
