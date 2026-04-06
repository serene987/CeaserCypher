/**
 * Caesar Cipher Implementation in JavaScript
 * 
 * Handles entire sentences including:
 * - Uppercase and lowercase letters
 * - Spaces
 * - Punctuation marks
 * - Numbers
 */

function caesarShift(text, shift, isEncrypt) {
    let result = '';
    
    // Adjust shift for decryption
    if (!isEncrypt) {
        shift = -shift;
    }
    
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        
        // Check if character is uppercase letter
        if (char >= 'A' && char <= 'Z') {
            let charCode = char.charCodeAt(0);
            let shifted = ((charCode - 65 + shift) % 26 + 26) % 26;
            result += String.fromCharCode(shifted + 65);
        }
        // Check if character is lowercase letter
        else if (char >= 'a' && char <= 'z') {
            let charCode = char.charCodeAt(0);
            let shifted = ((charCode - 97 + shift) % 26 + 26) % 26;
            result += String.fromCharCode(shifted + 97);
        }
        // Keep spaces, punctuation, and numbers unchanged
        else {
            result += char;
        }
    }
    
    return result;
}

function encrypt() {
    const inputText = document.getElementById('inputText').value;
    const shiftKey = 3; // Fixed shift key
    
    if (!inputText) {
        alert('Please enter text to encrypt');
        return;
    }
    
    const encrypted = caesarShift(inputText, shiftKey, true);
    document.getElementById('outputText').value = encrypted;
}

function decrypt() {
    const inputText = document.getElementById('inputText').value;
    const shiftKey = 3; // Fixed shift key
    
    if (!inputText) {
        alert('Please enter text to decrypt');
        return;
    }
    
    const decrypted = caesarShift(inputText, shiftKey, false);
    document.getElementById('outputText').value = decrypted;
}

function clearAll() {
    document.getElementById('inputText').value = '';
    document.getElementById('outputText').value = '';
}

// Allow Enter key to encrypt
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('inputText').addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            encrypt();
        }
    });
});
