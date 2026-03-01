"""Caesar Cipher implementation,left shift by default"""

alphabet = "abcdefghijklmnopqrstuvwxyz"
ALPHABET_UPPER = alphabet.upper()

def caesar_decode(message, offset):
    encrypted_message = ''
    for character in message:
        if character in alphabet:
            character_value = alphabet.find(character)
            encrypted_message += alphabet[(character_value + offset) % len(alphabet)]
        elif character in ALPHABET_UPPER:
            character_value = ALPHABET_UPPER.find(character)
            encrypted_message += ALPHABET_UPPER[(character_value + offset) % len(ALPHABET_UPPER)]
        else:
            # to keep spaces and punctuations as is
            encrypted_message += character
    return encrypted_message

# to test the decoder with "Ebiil", should retyrn "Hello!"
# print(caesar_decode("Ebiil!", 3))

def caesar_encode(message, offset):
    # Encoding is just decoding with negative offset
    return caesar_decode(message, -offset)

# to test the encoder with "Hello!"
# print(caesar_encoder("Hello!", 3))

"""
def caesar_encoder(message, offset):
    decrypted_message = ''
    for character in message:
        if character in alphabet:
            character_value = alphabet.find(character)
            encrypted_message += alphabet[(character_value + offset) % len(alphabet)]
        else:
            encrypted_message += character
    return encrypted_message
"""

def caesar_bruteforce(message):
    results = {}
    for brute_offset in range(len(alphabet)):
        results[brute_offset] = caesar_decode(message, brute_offset)
    return results

# test the bruteforce with "Ebiil!"
# print(caesar_bruteforce("Ebiil!"))