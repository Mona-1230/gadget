import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(items);
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const discount = subtotal > 100000 ? subtotal * 0.15 : subtotal > 50000 ? subtotal * 0.10 : subtotal > 25000 ? subtotal * 0.05 : 0;
  const total = subtotal - discount;

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', padding: '40px 20px'}}>
      <div style={{maxWidth: '1000px', margin: '0 auto'}}>
        <h1 style={{fontSize: '48px', color: '#2c3e50', marginBottom: '40px', textAlign: 'center'}}>Shopping Cart</h1>
        
        {cartItems.length === 0 ? (
          <div style={{textAlign: 'center', padding: '60px'}}>
            <div style={{fontSize: '80px', marginBottom: '20px'}}>🛒</div>
            <h2 style={{fontSize: '32px', color: '#7f8c8d', marginBottom: '20px'}}>Your cart is empty</h2>
            <Link to="/products" style={{display: 'inline-block', padding: '15px 40px', backgroundColor: '#3498db', color: 'white', textDecoration: 'none', borderRadius: '10px', fontSize: '18px', fontWeight: 'bold'}}>Continue Shopping</Link>
          </div>
        ) : (
          <>
            {cartItems.map(item => (
              <div key={item.id} style={{backgroundColor: 'white', padding: '20px', borderRadius: '15px', marginBottom: '20px', display: 'flex', gap: '20px', alignItems: 'center', boxShadow: '0 5px 15px rgba(0,0,0,0.1)'}}>
                <img src={item.image} alt={item.name} style={{width: '100px', height: '100px', objectFit: 'cover', borderRadius: '10px'}} />
                <div style={{flex: 1}}>
                  <h3 style={{fontSize: '24px', color: '#2c3e50', marginBottom: '10px'}}>{item.name}</h3>
                  <p style={{fontSize: '20px', color: '#27ae60', fontWeight: 'bold'}}>₹{item.price}</p>
                </div>
                <button onClick={() => removeFromCart(item.id)} style={{padding: '10px 20px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'}}>Remove</button>
              </div>
            ))}
            
            {/* Discount Offers Banner */}
            <div style={{backgroundColor: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)', background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)', padding: '20px', borderRadius: '15px', marginTop: '20px', color: 'white', textAlign: 'center'}}>
              <h3 style={{fontSize: '24px', marginBottom: '15px'}}>🎉 Special Offers!</h3>
              <div style={{display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '10px'}}>
                <div style={{fontSize: '16px'}}>💰 5% OFF on ₹25,000+</div>
                <div style={{fontSize: '16px'}}>🔥 10% OFF on ₹50,000+</div>
                <div style={{fontSize: '16px'}}>✨ 15% OFF on ₹1,00,000+</div>
              </div>
            </div>
            
            <div style={{backgroundColor: 'white', padding: '30px', borderRadius: '15px', marginTop: '20px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)'}}>
              <div style={{marginBottom: '15px'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                  <span style={{fontSize: '20px', color: '#7f8c8d'}}>Subtotal:</span>
                  <span style={{fontSize: '20px', color: '#2c3e50'}}>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                    <span style={{fontSize: '20px', color: '#e74c3c'}}>Discount ({Math.round((discount/subtotal)*100)}% OFF):</span>
                    <span style={{fontSize: '20px', color: '#e74c3c', fontWeight: 'bold'}}>-₹{Math.round(discount)}</span>
                  </div>
                )}
                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                  <span style={{fontSize: '18px', color: '#27ae60'}}>Free Shipping:</span>
                  <span style={{fontSize: '18px', color: '#27ae60', fontWeight: 'bold'}}>FREE</span>
                </div>
                <hr style={{margin: '15px 0', border: '1px solid #ecf0f1'}} />
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
                  <h2 style={{fontSize: '32px', color: '#2c3e50'}}>Total:</h2>
                  <h2 style={{fontSize: '32px', color: '#27ae60', fontWeight: 'bold'}}>₹{Math.round(total)}</h2>
                </div>
                {discount > 0 && (
                  <div style={{backgroundColor: '#d5f4e6', padding: '10px', borderRadius: '8px', marginBottom: '15px', textAlign: 'center'}}>
                    <span style={{color: '#27ae60', fontWeight: 'bold', fontSize: '18px'}}>🎉 You saved ₹{Math.round(discount)}!</span>
                  </div>
                )}
                <Link to="/checkout" style={{display: 'block', textAlign: 'center', padding: '18px', backgroundColor: '#27ae60', color: 'white', textDecoration: 'none', borderRadius: '10px', fontSize: '20px', fontWeight: 'bold'}}>Proceed to Checkout</Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
