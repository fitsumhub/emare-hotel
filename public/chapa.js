// Chapa Payment Gateway SDK
window.Chapa = {
  configure: function(config) {
    this.config = config;
  },
  
  open: function(paymentData) {
    console.log('Chapa Payment initialized with:', paymentData);
    
    // Mock payment process - in production, this would redirect to Chapa
    const mockPayment = () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const success = Math.random() > 0.1; // 90% success rate for demo
          
          if (success) {
            resolve({
              status: 'success',
              reference: paymentData.tx_ref,
              amount: paymentData.amount,
              currency: paymentData.currency
            });
          } else {
            reject({
              status: 'failed',
              message: 'Payment failed'
            });
          }
        }, 2000);
      });
    };
    
    // Show payment modal (mock)
    const modal = document.createElement('div');
    modal.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
      ">
        <div style="
          background: white;
          padding: 20px;
          border-radius: 8px;
          text-align: center;
          max-width: 400px;
          width: 90%;
        ">
          <h3>Chapa Payment</h3>
          <p>Amount: ${paymentData.amount} ${paymentData.currency}</p>
          <p>Processing payment...</p>
          <div style="margin: 20px 0;">
            <div style="
              width: 40px;
              height: 40px;
              border: 4px solid #f3f3f3;
              border-top: 4px solid #3498db;
              border-radius: 50%;
              animation: spin 1s linear infinite;
              margin: 0 auto;
            "></div>
          </div>
        </div>
      </div>
      <style>
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      </style>
    `;
    
    document.body.appendChild(modal);
    
    mockPayment()
      .then(result => {
        document.body.removeChild(modal);
        window.location.href = paymentData.return_url + '?status=success&reference=' + result.reference;
      })
      .catch(error => {
        document.body.removeChild(modal);
        window.location.href = paymentData.return_url + '?status=failed&error=' + encodeURIComponent(error.message);
      });
  }
};