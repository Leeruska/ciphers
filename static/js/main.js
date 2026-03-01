// Tab switching functionality
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        // Remove active class from all tabs and buttons
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-btn').forEach(b => {
            b.classList.remove('active');
        });
        
        // Add active class to clicked button and corresponding tab
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// Character count update
document.getElementById('encode-message').addEventListener('input', (e) => {
    document.getElementById('encode-count').textContent = e.target.value.length;
});

document.getElementById('decode-message').addEventListener('input', (e) => {
    document.getElementById('decode-count').textContent = e.target.value.length;
});

// Update encode options based on cipher selection
function updateEncodeOptions() {
    const cipherType = document.getElementById('encode-cipher').value;
    const optionsDiv = document.getElementById('encode-options');
    
    if (cipherType === 'caesar') {
        optionsDiv.innerHTML = `
            <div class="form-section">
                <label for="encode-offset">Offset (1-25):</label>
                <input type="number" id="encode-offset" min="1" max="25" value="3">
            </div>
        `;
    } else if (cipherType === 'vigenere') {
        optionsDiv.innerHTML = `
            <div class="form-section">
                <label for="encode-key">Key:</label>
                <input type="text" id="encode-key" placeholder="Enter encryption key (letters only)">
            </div>
        `;
    }
}

// Update decode options based on cipher selection
function updateDecodeOptions() {
    const cipherType = document.getElementById('decode-cipher').value;
    const optionsDiv = document.getElementById('decode-options');
    
    if (cipherType === 'caesar') {
        optionsDiv.innerHTML = `
            <div class="form-section">
                <label for="decode-offset">Offset (1-25):</label>
                <input type="number" id="decode-offset" min="1" max="25" value="3">
            </div>
        `;
    } else if (cipherType === 'carbon_bruteforce') {
        optionsDiv.innerHTML = '';
    } else if (cipherType === 'vigenere') {
        optionsDiv.innerHTML = `
            <div class="form-section">
                <label for="decode-key">Key:</label>
                <input type="text" id="decode-key" placeholder="Enter decryption key (letters only)">
            </div>
        `;
    }
}

// Handle encoding
async function handleEncode() {
    const message = document.getElementById('encode-message').value.trim();
    const cipherType = document.getElementById('encode-cipher').value;
    const resultDiv = document.getElementById('encode-result');
    
    if (!message) {
        showResult(resultDiv, 'Please enter a message', true);
        return;
    }
    
    const payload = {
        message: message,
        cipher_type: cipherType
    };
    
    if (cipherType === 'caesar') {
        payload.offset = parseInt(document.getElementById('encode-offset').value);
    } else if (cipherType === 'vigenere') {
        payload.key = document.getElementById('encode-key').value.trim();
        if (!payload.key) {
            showResult(resultDiv, 'Please enter an encryption key', true);
            return;
        }
    }
    
    try {
        const response = await fetch('/encode', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            showResult(resultDiv, data.error, true);
        } else {
            showResult(resultDiv, data.result, false, payload.cipher_type);
        }
    } catch (error) {
        showResult(resultDiv, 'Error: ' + error.message, true);
    }
}

// Handle decoding
async function handleDecode() {
    const message = document.getElementById('decode-message').value.trim();
    const cipherType = document.getElementById('decode-cipher').value;
    const resultDiv = document.getElementById('decode-result');
    
    if (!message) {
        showResult(resultDiv, 'Please enter a message', true);
        return;
    }
    
    const payload = {
        message: message,
        cipher_type: cipherType
    };
    
    if (cipherType === 'caesar') {
        payload.offset = parseInt(document.getElementById('decode-offset').value);
    } else if (cipherType === 'vigenere') {
        payload.key = document.getElementById('decode-key').value.trim();
        if (!payload.key) {
            showResult(resultDiv, 'Please enter a decryption key', true);
            return;
        }
    }
    
    try {
        const response = await fetch('/decode', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            showResult(resultDiv, data.error, true);
        } else {
            showResult(resultDiv, data.result, false, cipherType);
        }
    } catch (error) {
        showResult(resultDiv, 'Error: ' + error.message, true);
    }
}

// Display results
function showResult(resultDiv, result, isError, cipherType = null) {
    resultDiv.classList.add('show');
    
    if (isError) {
        resultDiv.classList.add('error');
        resultDiv.innerHTML = `<div class="error-message">${result}</div>`;
    } else {
        resultDiv.classList.remove('error');
        
        // Handle brute force results
        if (typeof result === 'object' && result !== null) {
            let html = '<div class="result-label">All Possible Decodings:</div>';
            for (const [offset, decoded] of Object.entries(result)) {
                html += `
                    <div class="brute-force-item">
                        <strong>Offset ${offset}:</strong> ${decoded}
                    </div>
                `;
            }
            resultDiv.innerHTML = html;
        } else {
            resultDiv.innerHTML = `
                <div class="result-label">Result:</div>
                <div class="result-output">${result}</div>
                <button class="copy-btn" onclick="copyToClipboard('${result.replace(/'/g, "\\'")}')">Copy Result</button>
            `;
        }
    }
}

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied to clipboard!');
    });
}
