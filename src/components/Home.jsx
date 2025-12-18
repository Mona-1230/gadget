import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{minHeight: '100vh'}}>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-100px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeInUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .card-hover:hover {
          transform: translateY(-15px) scale(1.05);
          box-shadow: 0 25px 60px rgba(0,0,0,0.3);
        }
      `}</style>
      
      <div style={{textAlign: 'center', padding: '120px 20px 80px', background: 'linear-gradient(-45deg, #667eea, #764ba2, #f093fb, #4facfe)', backgroundSize: '400% 400%', animation: 'gradient 15s ease infinite', color: 'white', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: '10%', left: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)', borderRadius: '50%', animation: 'float 6s ease-in-out infinite'}}></div>
        <div style={{position: 'absolute', bottom: '20%', right: '15%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)', borderRadius: '50%', animation: 'float 8s ease-in-out infinite'}}></div>
        <div style={{position: 'absolute', top: '50%', right: '5%', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', borderRadius: '50%', animation: 'float 10s ease-in-out infinite'}}></div>
        
        <h1 style={{fontSize: '80px', marginBottom: '25px', fontWeight: 'bold', textShadow: '4px 4px 8px rgba(0,0,0,0.3)', position: 'relative', zIndex: 1, letterSpacing: '2px', animation: 'fadeInUp 1s ease-out'}}>🚀 TechStore</h1>
        <p style={{fontSize: '36px', marginBottom: '50px', opacity: 0.95, position: 'relative', zIndex: 1, textShadow: '2px 2px 4px rgba(0,0,0,0.2)', animation: 'fadeInUp 1.2s ease-out'}}>Discover Amazing Electronics ✨</p>
        <Link to="/products" style={{display: 'inline-block', padding: '22px 70px', background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)', color: 'white', textDecoration: 'none', borderRadius: '50px', fontSize: '26px', fontWeight: 'bold', boxShadow: '0 20px 40px rgba(255,107,107,0.5)', position: 'relative', zIndex: 1, animation: 'pulse 2s ease-in-out infinite, fadeInUp 1.4s ease-out'}}>Shop Now 🛍️</Link>
      </div>
      
      <div style={{padding: '80px 20px', background: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 50%, #ff9ff3 100%)'}}>
        <h2 style={{textAlign: 'center', fontSize: '52px', color: '#2d3436', marginBottom: '60px', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.1)'}}>🌟 Featured Categories</h2>
        <div style={{display: 'flex', justifyContent: 'center', gap: '50px', flexWrap: 'wrap', maxWidth: '1200px', margin: '0 auto'}}>
          <div className="card-hover" style={{background: 'linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)', padding: '50px', borderRadius: '25px', width: '300px', textAlign: 'center', boxShadow: '0 20px 50px rgba(108,92,231,0.4)', color: 'white', transition: 'all 0.3s', animation: 'slideInLeft 1s ease-out'}}>
            <div style={{fontSize: '80px', marginBottom: '25px', animation: 'bounce 2s ease-in-out infinite'}}>📱</div>
            <h3 style={{marginBottom: '20px', fontSize: '32px', fontWeight: 'bold'}}>Smartphones</h3>
            <p style={{fontSize: '18px', opacity: 0.9, lineHeight: '1.6'}}>Latest models with amazing features</p>
          </div>
          <div className="card-hover" style={{background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)', padding: '50px', borderRadius: '25px', width: '300px', textAlign: 'center', boxShadow: '0 20px 50px rgba(9,132,227,0.4)', color: 'white', transition: 'all 0.3s', animation: 'fadeInUp 1.2s ease-out'}}>
            <div style={{fontSize: '80px', marginBottom: '25px', animation: 'bounce 2.2s ease-in-out infinite'}}>💻</div>
            <h3 style={{marginBottom: '20px', fontSize: '32px', fontWeight: 'bold'}}>Laptops</h3>
            <p style={{fontSize: '18px', opacity: 0.9, lineHeight: '1.6'}}>Powerful machines for every need</p>
          </div>
          <div className="card-hover" style={{background: 'linear-gradient(135deg, #fd79a8 0%, #e84393 100%)', padding: '50px', borderRadius: '25px', width: '300px', textAlign: 'center', boxShadow: '0 20px 50px rgba(232,67,147,0.4)', color: 'white', transition: 'all 0.3s', animation: 'slideInRight 1s ease-out'}}>
            <div style={{fontSize: '80px', marginBottom: '25px', animation: 'bounce 2.4s ease-in-out infinite'}}>⌚</div>
            <h3 style={{marginBottom: '20px', fontSize: '32px', fontWeight: 'bold'}}>Wearables</h3>
            <p style={{fontSize: '18px', opacity: 0.9, lineHeight: '1.6'}}>Smart watches and fitness trackers</p>
          </div>
        </div>
      </div>

      <div style={{padding: '80px 20px', background: 'linear-gradient(135deg, #81ecec 0%, #00cec9 50%, #74b9ff 100%)'}}>
        <h2 style={{textAlign: 'center', fontSize: '52px', color: '#2d3436', marginBottom: '60px', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.1)'}}>💎 Why Shop With Us?</h2>
        <div style={{display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', maxWidth: '1200px', margin: '0 auto'}}>
          <div className="card-hover" style={{backgroundColor: 'white', padding: '40px', borderRadius: '25px', width: '260px', textAlign: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.2)', transition: 'all 0.3s', animation: 'fadeInUp 0.8s ease-out'}}>
            <div style={{fontSize: '64px', marginBottom: '25px', animation: 'float 3s ease-in-out infinite'}}>🚚</div>
            <h4 style={{color: '#2d3436', marginBottom: '15px', fontSize: '24px', fontWeight: 'bold'}}>Free Delivery</h4>
            <p style={{color: '#636e72', fontSize: '16px', lineHeight: '1.5'}}>On orders above ₹50,000</p>
          </div>
          <div className="card-hover" style={{backgroundColor: 'white', padding: '40px', borderRadius: '25px', width: '260px', textAlign: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.2)', transition: 'all 0.3s', animation: 'fadeInUp 1s ease-out'}}>
            <div style={{fontSize: '64px', marginBottom: '25px', animation: 'float 3.5s ease-in-out infinite'}}>🔒</div>
            <h4 style={{color: '#2d3436', marginBottom: '15px', fontSize: '24px', fontWeight: 'bold'}}>Secure Payment</h4>
            <p style={{color: '#636e72', fontSize: '16px', lineHeight: '1.5'}}>100% safe transactions</p>
          </div>
          <div className="card-hover" style={{backgroundColor: 'white', padding: '40px', borderRadius: '25px', width: '260px', textAlign: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.2)', transition: 'all 0.3s', animation: 'fadeInUp 1.2s ease-out'}}>
            <div style={{fontSize: '64px', marginBottom: '25px', animation: 'float 4s ease-in-out infinite'}}>🎁</div>
            <h4 style={{color: '#2d3436', marginBottom: '15px', fontSize: '24px', fontWeight: 'bold'}}>Best Deals</h4>
            <p style={{color: '#636e72', fontSize: '16px', lineHeight: '1.5'}}>Amazing offers daily</p>
          </div>
          <div className="card-hover" style={{backgroundColor: 'white', padding: '40px', borderRadius: '25px', width: '260px', textAlign: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.2)', transition: 'all 0.3s', animation: 'fadeInUp 1.4s ease-out'}}>
            <div style={{fontSize: '64px', marginBottom: '25px', animation: 'float 4.5s ease-in-out infinite'}}>💬</div>
            <h4 style={{color: '#2d3436', marginBottom: '15px', fontSize: '24px', fontWeight: 'bold'}}>24/7 Support</h4>
            <p style={{color: '#636e72', fontSize: '16px', lineHeight: '1.5'}}>Always here for you</p>
          </div>
        </div>
      </div>

      <div style={{padding: '60px 20px', background: 'linear-gradient(135deg, #fd79a8 0%, #fdcb6e 100%)'}}>
        <h2 style={{textAlign: 'center', fontSize: '48px', color: 'white', marginBottom: '50px', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.3)'}}>🎉 Special Offers</h2>
        <div style={{display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', maxWidth: '1200px', margin: '0 auto'}}>
          <div style={{backgroundColor: 'white', padding: '35px', borderRadius: '20px', width: '280px', textAlign: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.2)'}}>
            <div style={{fontSize: '56px', marginBottom: '20px'}}>💰</div>
            <h4 style={{color: '#2d3436', marginBottom: '10px', fontSize: '22px', fontWeight: 'bold'}}>Exchange Offers</h4>
            <p style={{color: '#636e72', fontSize: '15px'}}>Get up to ₹75,000 off on exchange of old devices</p>
          </div>
          <div style={{backgroundColor: 'white', padding: '35px', borderRadius: '20px', width: '280px', textAlign: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.2)'}}>
            <div style={{fontSize: '56px', marginBottom: '20px'}}>🏆</div>
            <h4 style={{color: '#2d3436', marginBottom: '10px', fontSize: '22px', fontWeight: 'bold'}}>Extended Warranty</h4>
            <p style={{color: '#636e72', fontSize: '15px'}}>Up to 3 years warranty on premium products</p>
          </div>
          <div style={{backgroundColor: 'white', padding: '35px', borderRadius: '20px', width: '280px', textAlign: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.2)'}}>
            <div style={{fontSize: '56px', marginBottom: '20px'}}>💳</div>
            <h4 style={{color: '#2d3436', marginBottom: '10px', fontSize: '22px', fontWeight: 'bold'}}>No Cost EMI</h4>
            <p style={{color: '#636e72', fontSize: '15px'}}>0% interest EMI on all major credit cards</p>
          </div>
        </div>
      </div>

      <div style={{padding: '80px 20px', background: 'linear-gradient(135deg, #55efc4 0%, #00b894 50%, #a29bfe 100%)'}}>
        <h2 style={{textAlign: 'center', fontSize: '52px', color: '#2d3436', marginBottom: '60px', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.1)'}}>🎯 Product Categories</h2>
        <div style={{display: 'flex', justifyContent: 'center', gap: '35px', flexWrap: 'wrap', maxWidth: '1200px', margin: '0 auto'}}>
          <div className="card-hover" style={{backgroundColor: 'white', padding: '35px', borderRadius: '20px', width: '240px', textAlign: 'center', boxShadow: '0 12px 35px rgba(0,0,0,0.15)', transition: 'all 0.3s', animation: 'slideInLeft 1s ease-out'}}>
            <div style={{fontSize: '56px', marginBottom: '20px', animation: 'rotate 20s linear infinite'}}>🎧</div>
            <h4 style={{color: '#2d3436', fontSize: '22px', fontWeight: 'bold'}}>Audio</h4>
          </div>
          <div className="card-hover" style={{backgroundColor: 'white', padding: '35px', borderRadius: '20px', width: '240px', textAlign: 'center', boxShadow: '0 12px 35px rgba(0,0,0,0.15)', transition: 'all 0.3s', animation: 'fadeInUp 1.2s ease-out'}}>
            <div style={{fontSize: '56px', marginBottom: '20px', animation: 'bounce 2s ease-in-out infinite'}}>📷</div>
            <h4 style={{color: '#2d3436', fontSize: '22px', fontWeight: 'bold'}}>Cameras</h4>
          </div>
          <div className="card-hover" style={{backgroundColor: 'white', padding: '35px', borderRadius: '20px', width: '240px', textAlign: 'center', boxShadow: '0 12px 35px rgba(0,0,0,0.15)', transition: 'all 0.3s', animation: 'fadeInUp 1.4s ease-out'}}>
            <div style={{fontSize: '56px', marginBottom: '20px', animation: 'pulse 2s ease-in-out infinite'}}>🖥️</div>
            <h4 style={{color: '#2d3436', fontSize: '22px', fontWeight: 'bold'}}>Monitors</h4>
          </div>
          <div className="card-hover" style={{backgroundColor: 'white', padding: '35px', borderRadius: '20px', width: '240px', textAlign: 'center', boxShadow: '0 12px 35px rgba(0,0,0,0.15)', transition: 'all 0.3s', animation: 'slideInRight 1s ease-out'}}>
            <div style={{fontSize: '56px', marginBottom: '20px', animation: 'float 3s ease-in-out infinite'}}>⌨️</div>
            <h4 style={{color: '#2d3436', fontSize: '22px', fontWeight: 'bold'}}>Accessories</h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
