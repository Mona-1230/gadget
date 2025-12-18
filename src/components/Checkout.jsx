import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'cod'
  });
  const navigate = useNavigate();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(items);
  }, []);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Order Placed Successfully! Your order will be delivered in 3-5 business days.');
    localStorage.removeItem('cart');
    navigate('/products');
  };

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', padding: '40px 20px'}}>
      <div style={{maxWidth: '1000px', margin: '0 auto'}}>
        <h1 style={{fontSize: '48px', color: '#2c3e50', marginBottom: '40px', textAlign: 'center'}}>Checkout</h1>
        
        <div style={{display: 'flex', gap: '30px', flexWrap: 'wrap'}}>
          <div style={{flex: 1, minWidth: '300px'}}>
            <div style={{backgroundColor: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)'}}>
              <h2 style={{fontSize: '28px', color: '#2c3e50', marginBottom: '25px'}}>Shipping Details</h2>
              <form onSubmit={handleSubmit}>
                <div style={{marginBottom: '20px'}}>
                  <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
                </div>
                <div style={{marginBottom: '20px'}}>
                  <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
                </div>
                <div style={{marginBottom: '20px'}}>
                  <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Phone</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
                </div>
                <div style={{marginBottom: '20px'}}>
                  <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Address</label>
                  <textarea name="address" value={formData.address} onChange={handleChange} required rows="3" style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px', resize: 'vertical'}}></textarea>
                </div>
                <div style={{display: 'flex', gap: '15px', marginBottom: '20px'}}>
                  <div style={{flex: 1}}>
                    <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>City</label>
                    <input type="text" name="city" value={formData.city} onChange={handleChange} required style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
                  </div>
                  <div style={{flex: 1}}>
                    <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Pincode</label>
                    <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} required style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
                  </div>
                </div>
                <div style={{marginBottom: '25px'}}>
                  <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Payment Method</label>
                  <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange} style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}}>
                    <option value="cod">Cash on Delivery</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="upi">UPI</option>
                  </select>
                </div>
                
                {formData.paymentMethod === 'card' && (
                  <div style={{backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '10px', marginBottom: '25px'}}>
                    <h3 style={{fontSize: '20px', color: '#2c3e50', marginBottom: '20px', fontWeight: 'bold'}}>💳 Credit Card Details</h3>
                    <div style={{marginBottom: '15px'}}>
                      <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Card Number</label>
                      <input type="text" placeholder="1234 5678 9012 3456" maxLength="19" style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
                    </div>
                    <div style={{marginBottom: '15px'}}>
                      <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Cardholder Name</label>
                      <input type="text" placeholder="John Doe" style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
                    </div>
                    <div style={{display: 'flex', gap: '15px', marginBottom: '15px'}}>
                      <div style={{flex: 1}}>
                        <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Expiry Date</label>
                        <input type="text" placeholder="MM/YY" maxLength="5" style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
                      </div>
                      <div style={{flex: 1}}>
                        <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>CVV</label>
                        <input type="password" placeholder="123" maxLength="3" style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
                      </div>
                    </div>
                    <div style={{backgroundColor: '#e8f5e8', padding: '15px', borderRadius: '8px', border: '1px solid #27ae60'}}>
                      <h4 style={{color: '#27ae60', marginBottom: '10px', fontSize: '16px', fontWeight: 'bold'}}>✓ Secure Payment</h4>
                      <p style={{color: '#2c3e50', fontSize: '14px', margin: 0}}>Your card details are encrypted and secure. We support Visa, MasterCard, and American Express.</p>
                    </div>
                  </div>
                )}
                
                {formData.paymentMethod === 'upi' && (
                  <div style={{backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '10px', marginBottom: '25px'}}>
                    <h3 style={{fontSize: '20px', color: '#2c3e50', marginBottom: '20px', fontWeight: 'bold'}}>📱 UPI Payment</h3>
                    <div style={{marginBottom: '15px'}}>
                      <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>UPI ID</label>
                      <input type="text" placeholder="yourname@paytm" style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
                    </div>
                    <div style={{display: 'flex', gap: '15px', marginBottom: '15px'}}>
                      <button type="button" style={{flex: 1, padding: '12px', backgroundColor: '#673ab7', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold'}}>PhonePe</button>
                      <button type="button" style={{flex: 1, padding: '12px', backgroundColor: '#00bcd4', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold'}}>Paytm</button>
                      <button type="button" style={{flex: 1, padding: '12px', backgroundColor: '#4caf50', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold'}}>Google Pay</button>
                    </div>
                    <div style={{backgroundColor: '#e3f2fd', padding: '15px', borderRadius: '8px', border: '1px solid #2196f3'}}>
                      <h4 style={{color: '#2196f3', marginBottom: '10px', fontSize: '16px', fontWeight: 'bold'}}>⚡ Instant Payment</h4>
                      <p style={{color: '#2c3e50', fontSize: '14px', margin: 0}}>Pay instantly using your UPI ID or scan QR code with any UPI app.</p>
                    </div>
                  </div>
                )}
                
                <button type="submit" style={{width: '100%', padding: '16px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '10px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer'}}>Place Order</button>
              </form>
            </div>
          </div>
          
          <div style={{width: '350px'}}>
            <div style={{backgroundColor: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)'}}>
              <h2 style={{fontSize: '28px', color: '#2c3e50', marginBottom: '25px'}}>Order Summary</h2>
              {cartItems.map(item => (
                <div key={item.id} style={{marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #e0e0e0'}}>
                  <h4 style={{fontSize: '16px', color: '#2c3e50', marginBottom: '5px'}}>{item.name}</h4>
                  <p style={{fontSize: '16px', color: '#27ae60', fontWeight: 'bold'}}>₹{item.price}</p>
                </div>
              ))}
              <div style={{marginTop: '20px', paddingTop: '20px', borderTop: '2px solid #2c3e50'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                  <span style={{fontSize: '18px', color: '#7f8c8d'}}>Subtotal:</span>
                  <span style={{fontSize: '18px', color: '#2c3e50', fontWeight: 'bold'}}>₹{total}</span>
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                  <span style={{fontSize: '18px', color: '#7f8c8d'}}>Shipping:</span>
                  <span style={{fontSize: '18px', color: '#27ae60', fontWeight: 'bold'}}>FREE</span>
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #e0e0e0'}}>
                  <span style={{fontSize: '24px', color: '#2c3e50', fontWeight: 'bold'}}>Total:</span>
                  <span style={{fontSize: '24px', color: '#27ae60', fontWeight: 'bold'}}>₹{total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
