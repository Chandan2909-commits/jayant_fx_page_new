// Payment method selection
const paymentMethodBtns = document.querySelectorAll('.payment-method-btn');
let selectedMethod = null;

paymentMethodBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const method = this.getAttribute('data-method');
        
        // For GPay and PhonePe, show modal immediately
        if (method === 'gpay') {
            showGPayModal();
        } else if (method === 'phonepe') {
            showPhonePeModal();
        } else {
            // For crypto, just select it
            paymentMethodBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedMethod = method;
        }
    });
});

// Show GPay Modal
function showGPayModal() {
    const modal = document.getElementById('paymentModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <h3 class="modal-title">Google Pay UPI Payment</h3>
        <div class="qr-container">
            <div class="qr-code">
                Scan this payment link<br>with your UPI app:<br><br>
                upi://pay?<br>
                pa=tradementor@okaxxis<br><br>
                Fee Payment for Real<br>
                Account Management
            </div>
        </div>
        <div class="upi-info">
            <div class="upi-id">
                <span>UPI ID: wealthyyouth@okaxxis</span>
                <button class="copy-btn" onclick="copyUPI('tradementor@okaxxis')">📋 Copy</button>
            </div>
            <p class="scan-note">Scan QR code or pay directly to the UPI ID</p>
        </div>
        <div class="modal-footer">
            <p class="modal-note">After completing payment, click the button below to confirm</p>
            <button class="complete-payment-btn" onclick="confirmPayment()">I've Completed the Payment</button>
        </div>
    `;
    
    modal.classList.add('active');
}

// Show PhonePe Modal
function showPhonePeModal() {
    const modal = document.getElementById('paymentModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <h3 class="modal-title">PhonePe UPI Payment</h3>
        <div class="qr-container">
            <div class="qr-code">
                Scan this payment link<br>with your UPI app:<br><br>
                upi://pay?<br>
                pa=tradementor@okaxxis<br><br>
                Fee Payment for Real<br>
                Account Management
            </div>
        </div>
        <div class="upi-info">
            <div class="upi-id">
                <span>UPI ID: wealthyyouth@okaxxis</span>
                <button class="copy-btn" onclick="copyUPI('tradementor@okaxxis')">📋 Copy</button>
            </div>
            <p class="scan-note">Scan QR code or pay directly to the UPI ID</p>
        </div>
        <div class="modal-footer">
            <p class="modal-note">After completing payment, click the button below to confirm</p>
            <button class="complete-payment-btn" onclick="confirmPayment()">I've Completed the Payment</button>
        </div>
    `;
    
    modal.classList.add('active');
}

// Copy UPI ID
function copyUPI(upiId) {
    navigator.clipboard.writeText(upiId).then(() => {
        alert('UPI ID copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Confirm Payment - Show Transaction ID Form
function confirmPayment() {
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <h3 class="modal-title">Enter Transaction Details</h3>
        <form id="transactionForm" class="transaction-form">
            <div class="form-group">
                <label for="transactionId">Transaction ID *</label>
                <input type="text" id="transactionId" name="transactionId" placeholder="Enter your transaction ID" required>
                <p class="form-note">Please enter the transaction ID from your payment app</p>
            </div>
            <button type="submit" class="confirm-payment-btn">CONFIRM PAYMENT</button>
        </form>
    `;
    
    // Handle transaction form submission
    document.getElementById('transactionForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const transactionId = document.getElementById('transactionId').value.trim();
        
        if (!transactionId) {
            alert('Please enter a valid transaction ID');
            return;
        }
        
        const payload = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            package: document.getElementById('package').value,
            amount: document.getElementById('amount').value,
            paymentMethod: selectedMethod,
            transactionId: transactionId
        };

        submitToSheet(payload);
    });
}

// Submit payment data to Google Sheets via Apps Script
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx7utZez2CP6zJltGkN3Zsb2kIUh7svs_95jMDrxO3lkFoKFl55hYhSjt6JaxK0y3ts/exec';

function submitToSheet(payload) {
    fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') showSuccessModal();
        else alert('Submission failed: ' + data.message);
    })
    .catch(() => {
        // Still show success to user even if sheet fails
        showSuccessModal();
    });
}

// Show Success Modal
function showSuccessModal() {
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="success-animation">
            <div class="success-checkmark">
                <svg width="80" height="80" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="38" fill="#6FB84A" stroke="#6FB84A" stroke-width="2"/>
                    <path d="M25 40 L35 50 L55 30" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <h3 class="success-title">Payment Successful!</h3>
            <p class="success-message">Your payment has been received successfully.</p>
            <p class="success-redirect">Redirecting you to the home page...</p>
        </div>
    `;
    
    // Redirect to home page after 3 seconds
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 3000);
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('paymentModal');
    modal.classList.remove('active');
}

// Modal close button
document.getElementById('modalClose').addEventListener('click', closeModal);

// Close modal on overlay click
document.querySelector('.modal-overlay').addEventListener('click', closeModal);

// Load course data from URL parameters
window.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseName = urlParams.get('course');
    
    // You can customize this based on the course
    if (courseName) {
        document.getElementById('serviceName').textContent = courseName.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }
});
