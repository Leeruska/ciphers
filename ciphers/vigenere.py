"""Vigenere Cipher implementation"""
alphabet = "abcdefghijklmnopqrstuvwxyz"

def vigenere_encode(message, key):
    result = []
    key = key.upper()
    key_index = 0
    
    for char in message:
        if char.isalpha():
            # Get the shift amount from the key
            shift = ord(key[key_index % len(key)]) - ord('A')
            # Determine if uppercase or lowercase
            ascii_offset = ord('A') if char.isupper() else ord('a')
            # Shift the character
            shifted = chr((ord(char) - ascii_offset + shift) % 26 + ascii_offset)
            result.append(shifted)
            key_index += 1
        else:
            # Keep non-alphabetic characters as is
            result.append(char)
    
    return ''.join(result)

def vigenere_decode(message, key):
    result = []
    key = key.upper()
    key_index = 0
    
    for char in message:
        if char.isalpha():
            # Get the shift amount from the key
            shift = ord(key[key_index % len(key)]) - ord('A')
            # Determine if uppercase or lowercase
            ascii_offset = ord('A') if char.isupper() else ord('a')
            # Shift back the character
            shifted = chr((ord(char) - ascii_offset - shift) % 26 + ascii_offset)
            result.append(shifted)
            key_index += 1
        else:
            # Keep non-alphabetic characters as is
            result.append(char)
    
    return ''.join(result)
