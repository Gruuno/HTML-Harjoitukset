from flask import Flask, jsonify
import json

app = Flask(__name__)

# Ottaa dictionary.json tiedoston ja lataa sen 'sanakirjaksi'
with open("dictionary.json", "r", encoding="utf-8") as file:
    dictionary = json.load(file)


# Kääntää sanan englannista suomeksi
# Linkki pitäisi myös olla muodossa; http://127.0.0.1:3000/translate/<sana>
@app.route("/translate/<word>", methods=["GET"])

def translate(word):
    # Etsii sanaa kirjainkoosta riippumatta, eli "Hello", "hello" tai "HELLO" ovat sama sana.
    for english, finnish in dictionary.items():
        if english.lower() == word.lower():
            return jsonify({
                "English": english,
                "Finnish": finnish
            })

    # Varuilta jos sanaa ei ole dictionary.jsonissa
    return jsonify({
        "error": "Word not found"
    }), 404

# Hakee sanakirjasta kaikki englanninkieliset sanat ja palauttaa ne JSON muodossa
# Linkki pitäisi myös olla muodossa; http://127.0.0.1:3000/words
@app.route("/words", methods=["GET"])
def words():
    return jsonify(list(dictionary.keys()))


# käynnistää palvelime
if __name__ == "__main__":
    app.run(port=3000, debug=True)
