# Cipher Encoder/Decoder Web App

WORK IN PROGRESS

A simple Flask web application for encoding and decoding messages using Caesar and Vigenere ciphers.
Language: English

## Features

- **Caesar Cipher (Known Offset)**: Encode/decode with a specified shift offset
- **Caesar Cipher (Brute Force)**: Automatically try all 26 possible shifts to decode
- **Vigenere Cipher**: Encode/decode using a secret key
- **Message limit**: Max 160 characters for nostalgia
- **Responsive UI**: Works on desktop and mobile devices

## Project Structure

```
ciphers/
├── app.py                 # Flask application and routes
├── requirements.txt       # Python dependencies
├── ciphers/               # Cipher implementation package
│   ├── __init__.py
│   ├── caesar.py          # Caesar cipher logic
│   ├── vigenere.py        # Vigenere cipher logic
│   └── utils.py           # Utility functions
├── templates/
│   └── index.html         # Web interface
├── static/
│   ├── css/
│   │   └── style.css      # Styling
│   └── js/
│       └── main.js        # Client-side interactions
└── .gitignore
```

## Installation & Setup

### 1. Install dependencies
```bash
pip install -r requirements.txt
```

### 2. Run the application
```bash
python app.py
```

The app will be available at `http://localhost:5000`

## API Endpoints

### POST /encode
Encode a message with the specified cipher.

**Request:**
```json
{
    "message": "Hello World",
    "cipher_type": "caesar",
    "offset": 3
}
```

**Response:**
```json
{
    "result": "Khoor Zruog"
}
```

### POST /decode
Decode a message with the specified cipher.

**Request (Caesar with known offset):**
```json
{
    "message": "Khoor Zruog",
    "cipher_type": "caesar",
    "offset": 3
}
```

**Request (Caesar brute force):**
```json
{
    "message": "Khoor Zruog",
    "cipher_type": "caesar_bruteforce"
}
```

**Response (brute force):**
```json
{
    "result": {
        "0": "Khoor Zruog",
        "1": "Jgnnq Yumpf",
        ...
        "3": "Hello World"
    }
}
```

## Usage

1. Open the web interface in your browser
2. Choose a cipher type (Caesar or Vigenere)
3. Enter your message (up to 160 characters)
4. For Caesar cipher, enter an offset (1-25)
5. For Vigenere cipher, enter a key (letters only)
6. Click "Encode" or "Decode"
7. View results and copy to clipboard if needed

## Notes

- The app preserves non-alphabetic characters (spaces, punctuation, numbers)
- Case is preserved during encoding/decoding
- Vigenere cipher requires a key (minimum 1 character)
- Caesar cipher brute force shows all possible decodings for the lenght of alphabet set (26 as default)

## Future Enhancements

- Dark mode?

## License

MIT
