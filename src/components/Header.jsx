import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Header() {
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCartCount(cart.length);
    };
    updateCartCount();
    window.addEventListener('storage', updateCartCount);
    const interval = setInterval(updateCartCount, 500);
    return () => {
      window.removeEventListener('storage', updateCartCount);
      clearInterval(interval);
    };
  }, []);

  return (
    <header style={{backgroundColor: '#2c3e50', padding: '20px 40px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto'}}>
        <Link to="/home" style={{color: 'white', fontSize: '28px', fontWeight: 'bold', textDecoration: 'none'}}>TechStore</Link>
        <nav style={{display: 'flex', gap: '30px', alignItems: 'center'}}>
          <Link to="/home" style={{color: 'white', textDecoration: 'none', fontSize: '18px', backgroundColor: location.pathname === '/home' ? '#3498db' : 'transparent', padding: '8px 16px', borderRadius: '20px', transition: 'all 0.3s'}}>Home</Link>
          <Link to="/products" style={{color: 'white', textDecoration: 'none', fontSize: '18px', backgroundColor: location.pathname === '/products' || location.pathname.startsWith('/products/') ? '#3498db' : 'transparent', padding: '8px 16px', borderRadius: '20px', transition: 'all 0.3s'}}>Products</Link>
          <Link to="/about" style={{color: 'white', textDecoration: 'none', fontSize: '18px', backgroundColor: location.pathname === '/about' ? '#3498db' : 'transparent', padding: '8px 16px', borderRadius: '20px', transition: 'all 0.3s'}}>About</Link>
          <Link to="/contact" style={{color: 'white', textDecoration: 'none', fontSize: '18px', backgroundColor: location.pathname === '/contact' ? '#3498db' : 'transparent', padding: '8px 16px', borderRadius: '20px', transition: 'all 0.3s'}}>Contact</Link>
          <Link to="/cart" style={{color: 'white', textDecoration: 'none', fontSize: '24px', position: 'relative', backgroundColor: location.pathname === '/cart' || location.pathname === '/checkout' ? '#3498db' : 'transparent', padding: '8px 12px', borderRadius: '20px', transition: 'all 0.3s'}}>
            🛒
            {cartCount > 0 && <span style={{position: 'absolute', top: '-8px', right: '-10px', backgroundColor: '#e74c3c', color: 'white', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold'}}>{cartCount}</span>}
          </Link>
          <Link to="/" style={{color: 'white', textDecoration: 'none', fontSize: '18px', backgroundColor: 'transparent', padding: '8px 16px', borderRadius: '20px', transition: 'all 0.3s'}}>Logout</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;