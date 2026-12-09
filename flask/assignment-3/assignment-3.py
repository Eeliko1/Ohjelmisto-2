import json
import os

from flask import Flask, request, Response

app = Flask(__name__)

DICTIONARY_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dictionary.json')


def read_dictionary():
    try:
        with open(DICTIONARY_FILE, 'r', encoding='utf-8') as file:
            return json.load(file)
    except FileNotFoundError:
        return {}


def save_dictionary(dictionary):
    with open(DICTIONARY_FILE, 'w', encoding='utf-8') as file:
        json.dump(dictionary, file, ensure_ascii=False, indent=4)


def error_response(message, status):
    response = {
        "message": message,
        "status": status
    }
    json_response = json.dumps(response)
    http_response = Response(response=json_response, status=status, mimetype="application/json")
    return http_response


@app.route('/add')
def add_word():
    args = request.args
    english = args.get("en")
    finnish = args.get("fi")

    if not english or not finnish:
        return error_response("Parameters en and fi are required", 400)

    english = english.strip().lower()
    finnish = finnish.strip().lower()

    dictionary = read_dictionary()
    dictionary[english] = finnish
    save_dictionary(dictionary)

    response = {
        "English": english,
        "Finnish": finnish,
        "message": "Word added"
    }
    return response


@app.errorhandler(404)
def page_not_found(error_code):
    return error_response("Invalid endpoint", 404)


if __name__ == '__main__':
    app.run(use_reloader=True, host='127.0.0.1', port=3000)
