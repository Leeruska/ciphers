from flask import Flask, render_template, request, jsonify
from ciphers.caesar import caesar_encode, caesar_decode, caesar_bruteforce
from ciphers.vigenere import vigenere_encode, vigenere_decode
from ciphers.utils import validate_message

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/encode', methods=['POST'])
def encode():
    data = request.json
    message = data.get('message', '').strip()
    cipher_type = data.get('cipher_type')
    
    # Validate message length
    if not validate_message(message):
        return jsonify({'error': 'Message must be 160 characters or less'}), 400
    
    try:
        if cipher_type == 'caesar':
            offset = int(data.get('offset', 0))
            result = caesar_encode(message, offset)
            return jsonify({'result': result})
        
        elif cipher_type == 'vigenere':
            key = data.get('key', '').strip()
            if not key:
                return jsonify({'error': 'Key is required for Vigenere cipher'}), 400
            result = vigenere_encode(message, key)
            return jsonify({'result': result})
        
        else:
            return jsonify({'error': 'Unknown cipher type'}), 400
    
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/decode', methods=['POST'])
def decode():
    data = request.json
    message = data.get('message', '').strip()
    cipher_type = data.get('cipher_type')
    
    if not validate_message(message):
        return jsonify({'error': 'Message must be 160 characters or less'}), 400
    
    try:
        if cipher_type == 'caesar':
            offset = int(data.get('offset', 0))
            result = caesar_decode(message, offset)
            return jsonify({'result': result})
        
        elif cipher_type == 'caesar_bruteforce':
            results = caesar_bruteforce(message)
            return jsonify({'result': results})
        
        elif cipher_type == 'vigenere':
            key = data.get('key', '').strip()
            if not key:
                return jsonify({'error': 'Key is required for Vigenere cipher'}), 400
            result = vigenere_decode(message, key)
            return jsonify({'result': result})
        
        else:
            return jsonify({'error': 'Unknown cipher type'}), 400
    
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)
