from flask import Flask, render_template, request, jsonify
from textblob import TextBlob
from transformers import pipeline
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize

app = Flask(__name__)

# Download NLTK data (only first time)
nltk.download('punkt')
nltk.download('stopwords')

# Models
chatbot = pipeline("text-generation", model="gpt2")
summarizer = pipeline("text-generation", model="gpt2")

# Home
@app.route('/')
def home():
    return render_template('index.html')

# 1. Sentiment Analysis
@app.route('/sentiment', methods=['POST'])
def sentiment():
    text = request.json['text']
    analysis = TextBlob(text)

    if analysis.sentiment.polarity > 0:
        result = "Positive"
    elif analysis.sentiment.polarity < 0:
        result = "Negative"
    else:
        result = "Neutral"

    return jsonify({'result': result})

# 2. Text Summarizer (using GPT2)
@app.route('/summarize', methods=['POST'])
def summarize():
    text = request.json['text']
    prompt = "Summarize this text:\n" + text + "\nSummary:"
    result = summarizer(prompt, max_length=100, num_return_sequences=1)

    return jsonify({'result': result[0]['generated_text']})

# 3. Chatbot
@app.route('/chat', methods=['POST'])
def chat():
    text = request.json['text']
    result = chatbot(text, max_length=50, num_return_sequences=1)

    return jsonify({'result': result[0]['generated_text']})



if __name__ == '__main__':
    app.run(debug=True)