// ========== DOM ELEMENTS ==========
const passwordOutput = document.getElementById('passwordOutput');
const generateBtn = document.getElementById('generate');
const copyBtn = document.getElementById('copyButton');
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const lowercaseCb = document.getElementById('lowercaseCb');
const uppercaseCb = document.getElementById('uppercaseCb');
const digitCb = document.getElementById('digitCb');
const specialsCb = document.getElementById('specialsCb');

// ========== CHARACTER SETS ==========
const CHAR_SETS = {
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-='
};

// ========== PASSWORD GENERATION ==========
function generatePassword() {
    // Build character pool based on selections
    let charPool = '';
    if (lowercaseCb.checked) charPool += CHAR_SETS.lowercase;
    if (uppercaseCb.checked) charPool += CHAR_SETS.uppercase;
    if (digitCb.checked) charPool += CHAR_SETS.numbers;
    if (specialsCb.checked) charPool += CHAR_SETS.symbols;
    
    // Validate selection
    if (charPool === '') {
        alert('Please select at least one character type!');
        return;
    }
    
    // Get password length
    const length = parseInt(lengthSlider.value);
    
    // Generate secure random password
    let password = '';
    
    // Use crypto.getRandomValues for better security [citation:3]
    const randomValues = new Uint32Array(length);
    window.crypto.getRandomValues(randomValues);
    
    for (let i = 0; i < length; i++) {
        const randomIndex = randomValues[i] % charPool.length;
        password += charPool[randomIndex];
    }
    
    // Display password
    passwordOutput.value = password;
}

// ========== COPY FUNCTION ==========
function copyPassword() {
    const password = passwordOutput.value;
    
    if (!password || password === 'Click Generate') {
        alert('Generate a password first!');
        return;
    }
    
    // Use Clipboard API [citation:2]
    navigator.clipboard.writeText(password)
        .then(() => {
            // Visual feedback
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✅ Copied!';
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 2000);
        })
        .catch(err => {
            console.error('Copy failed:', err);
            alert('Failed to copy password');
        });
}

// ========== UPDATE LENGTH DISPLAY ==========
function updateLengthDisplay() {
    lengthValue.textContent = lengthSlider.value;
}

// ========== EVENT LISTENERS ==========
document.addEventListener('DOMContentLoaded', function() {
    // Button listeners
    generateBtn.addEventListener('click', generatePassword);
    copyBtn.addEventListener('click', copyPassword);
    
    // Slider listener
    lengthSlider.addEventListener('input', updateLengthDisplay);
    
    // Optional: Auto-generate when options change
    lowercaseCb.addEventListener('change', generatePassword);
    uppercaseCb.addEventListener('change', generatePassword);
    digitCb.addEventListener('change', generatePassword);
    specialsCb.addEventListener('change', generatePassword);
    
    // Generate initial password
    generatePassword();
});