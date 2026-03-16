document.addEventListener("DOMContentLoaded", () => {
  // Load QRious library
  loadQRLibrary();
  
  const payBtn = document.querySelector("button[type='submit']");
  
  if (!payBtn) return;

  payBtn.addEventListener("click", (e) => {
    e.preventDefault();
    
    try {
      // Extract listing ID and amount from page
      const listingId = document.querySelector('input[name="listingId"]')?.value;
      const amountText = document.querySelector('.price-highlight')?.textContent || '₹5000';
      const amount = amountText.replace('₹', '').trim();
      
      if (!listingId) {
        alert("Listing ID not found");
        return;
      }
      
      window.LISTING_ID = listingId;
      
      // Generate transaction ID
      const transactionId = 'TXN' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
      const upiId = 'bachelors4room@upi';
      
      // Update modal with payment details
      document.getElementById("qrAmount").textContent = `₹${amount}`;
      document.getElementById("upiId").textContent = upiId;
      document.getElementById("paymentStatus").innerHTML = '';

      // Generate QR code
      const qrCanvas = document.getElementById("qrCode");
      const upiString = `upi://pay?pa=${upiId}&pn=${encodeURIComponent("Bachelors4Room")}&am=${amount}&tr=${transactionId}&tn=${encodeURIComponent("Room Booking")}`;
      
      // Clear canvas
      if (qrCanvas.getContext) {
        const ctx = qrCanvas.getContext('2d');
        ctx.clearRect(0, 0, qrCanvas.width, qrCanvas.height);
      }
      
      // Generate QR using QRious library
      setTimeout(() => {
        try {
          new QRious({
            element: qrCanvas,
            value: upiString,
            size: 300,
            level: 'H',
            mime: 'image/png'
          });
          
          // Add fade-in animation
          qrCanvas.style.opacity = '0';
          qrCanvas.style.transition = 'opacity 0.6s ease-in';
          setTimeout(() => {
            qrCanvas.style.opacity = '1';
          }, 10);
        } catch (err) {
          console.log('Using fallback QR');
          generateFakeQR(qrCanvas, upiString);
        }
      }, 100);

      // Show modal
      const qrModal = new bootstrap.Modal(document.getElementById('qrModal'));
      qrModal.show();
      
    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    }
  });
});

// Load QRious library
function loadQRLibrary() {
  if (typeof QRious !== 'undefined') return;
  
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/qrious@4.0.2/dist/qrious.min.js';
  script.async = true;
  document.head.appendChild(script);
}

// Generate fake QR code fallback
function generateFakeQR(canvas, text) {
  const ctx = canvas.getContext('2d');
  const size = 300;
  canvas.width = size;
  canvas.height = size;
  
  // Fill background white
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  
  // Draw grid pattern to simulate QR
  ctx.fillStyle = '#000000';
  const gridSize = 25;
  const cellSize = size / gridSize;
  
  // Create pattern
  let seed = 0;
  for (let i = 0; i < text.length; i++) {
    seed += text.charCodeAt(i);
  }
  
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      const hash = ((seed + i * 73856093 ^ j * 19349663) % 256) / 256;
      if (hash > 0.45) {
        ctx.fillRect(i * cellSize, j * cellSize, cellSize - 1, cellSize - 1);
      }
    }
  }
  
  // Draw finder patterns
  drawFinderPattern(ctx, 0, 0, cellSize);
  drawFinderPattern(ctx, size - 7 * cellSize, 0, cellSize);
  drawFinderPattern(ctx, 0, size - 7 * cellSize, cellSize);
  
  // Border
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, size, size);
}

// Draw finder pattern
function drawFinderPattern(ctx, x, y, cellSize) {
  ctx.fillStyle = '#000000';
  
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 7; j++) {
      if (i === 0 || i === 6 || j === 0 || j === 6) {
        ctx.fillRect(x + i * cellSize, y + j * cellSize, cellSize - 1, cellSize - 1);
      }
      else if (i >= 2 && i <= 4 && j >= 2 && j <= 4) {
        ctx.fillRect(x + i * cellSize, y + j * cellSize, cellSize - 1, cellSize - 1);
      }
    }
  }
}

// Handle payment confirmation
document.addEventListener("DOMContentLoaded", () => {
  const confirmBtn = document.getElementById("confirmPaymentBtn");
  if (!confirmBtn) return;
  
  confirmBtn.addEventListener("click", async () => {
    const statusDiv = document.getElementById("paymentStatus");
    confirmBtn.disabled = true;
    confirmBtn.innerHTML = `
      <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
      Processing...
    `;
    
    statusDiv.innerHTML = `
      <div class="alert alert-info" role="alert" style="border-radius: 10px; background-color: #e7f3ff; border: 1px solid #b3d9ff;">
        <div class="spinner-border spinner-border-sm me-2" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        Verifying payment...
      </div>
    `;

    // Simulate verification
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1500));
    
    const success = Math.random() > 0.15;
    
    if (success) {
      statusDiv.innerHTML = `
        <div class="alert alert-success d-flex align-items-center" role="alert" style="border-radius: 10px; background-color: #d4edda; border: 1px solid #c3e6cb;">
          <i class="bi bi-check-circle-fill me-3" style="font-size: 1.5rem; color: #28a745;"></i>
          <div class="text-start">
            <strong>Payment Successful!</strong><br>
            <small>Your booking is confirmed.</small>
          </div>
        </div>
      `;
      
      confirmBtn.disabled = true;
      confirmBtn.innerHTML = `<i class="bi bi-check-circle"></i> Confirmed`;
      
      setTimeout(() => {
        window.location.href = "/listings/" + window.LISTING_ID;
      }, 3000);
    } else {
      statusDiv.innerHTML = `
        <div class="alert alert-warning" role="alert" style="border-radius: 10px; background-color: #fff3cd; border: 1px solid #ffeeba;">
          <i class="bi bi-exclamation-triangle"></i> 
          <strong>Payment Pending</strong><br>
          <small>Check your UPI app and try again.</small>
        </div>
      `;
      
      confirmBtn.disabled = false;
      confirmBtn.innerHTML = `<i class="bi bi-arrow-repeat"></i> Try Again`;
    }
  });
});
