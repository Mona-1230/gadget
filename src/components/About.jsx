function About() {
  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto', padding: '60px 20px'}}>
        <div style={{textAlign: 'center', marginBottom: '60px'}}>
          <h1 style={{fontSize: '56px', color: 'white', marginBottom: '20px', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.3)'}}>About TechStore</h1>
          <p style={{fontSize: '24px', color: 'white', opacity: 0.9, textShadow: '1px 1px 2px rgba(0,0,0,0.2)'}}>Your Premium Electronics Destination Since 2020</p>
        </div>

        <div style={{display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '60px'}}>
          <div style={{backgroundColor: 'white', padding: '40px', borderRadius: '20px', flex: 1, minWidth: '300px', boxShadow: '0 20px 60px rgba(0,0,0,0.2)'}}>
            <h2 style={{fontSize: '32px', color: '#2c3e50', marginBottom: '20px', fontWeight: 'bold'}}>🚀 Our Mission</h2>
            <p style={{fontSize: '18px', color: '#7f8c8d', lineHeight: '1.6'}}>
              To provide cutting-edge technology products at competitive prices while delivering exceptional customer service. 
              We believe technology should be accessible to everyone, and we're committed to making that vision a reality.
            </p>
          </div>
          <div style={{backgroundColor: 'white', padding: '40px', borderRadius: '20px', flex: 1, minWidth: '300px', boxShadow: '0 20px 60px rgba(0,0,0,0.2)'}}>
            <h2 style={{fontSize: '32px', color: '#2c3e50', marginBottom: '20px', fontWeight: 'bold'}}>🎯 Our Vision</h2>
            <p style={{fontSize: '18px', color: '#7f8c8d', lineHeight: '1.6'}}>
              To become the leading online electronics retailer by offering the latest products, competitive pricing, 
              and unmatched customer support. We aim to create a seamless shopping experience for tech enthusiasts worldwide.
            </p>
          </div>
        </div>

        <div style={{backgroundColor: 'white', padding: '50px', borderRadius: '20px', marginBottom: '60px', boxShadow: '0 20px 60px rgba(0,0,0,0.2)'}}>
          <h2 style={{fontSize: '36px', color: '#2c3e50', marginBottom: '30px', fontWeight: 'bold', textAlign: 'center'}}>📊 Why Choose TechStore?</h2>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px'}}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '48px', marginBottom: '15px'}}>🏆</div>
              <h3 style={{fontSize: '20px', color: '#2c3e50', marginBottom: '10px', fontWeight: 'bold'}}>Premium Quality</h3>
              <p style={{fontSize: '16px', color: '#7f8c8d'}}>Only authentic products from authorized dealers</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '48px', marginBottom: '15px'}}>💰</div>
              <h3 style={{fontSize: '20px', color: '#2c3e50', marginBottom: '10px', fontWeight: 'bold'}}>Best Prices</h3>
              <p style={{fontSize: '16px', color: '#7f8c8d'}}>Competitive pricing with regular discounts</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '48px', marginBottom: '15px'}}>🚚</div>
              <h3 style={{fontSize: '20px', color: '#2c3e50', marginBottom: '10px', fontWeight: 'bold'}}>Fast Delivery</h3>
              <p style={{fontSize: '16px', color: '#7f8c8d'}}>Quick and secure delivery nationwide</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '48px', marginBottom: '15px'}}>🛡️</div>
              <h3 style={{fontSize: '20px', color: '#2c3e50', marginBottom: '10px', fontWeight: 'bold'}}>Warranty Support</h3>
              <p style={{fontSize: '16px', color: '#7f8c8d'}}>Extended warranty and after-sales service</p>
            </div>
          </div>
        </div>

        <div style={{backgroundColor: 'rgba(255,255,255,0.1)', padding: '40px', borderRadius: '20px', textAlign: 'center'}}>
          <h2 style={{fontSize: '36px', color: 'white', marginBottom: '20px', fontWeight: 'bold'}}>📈 Our Achievements</h2>
          <div style={{display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '20px'}}>
            <div>
              <h3 style={{fontSize: '32px', color: '#ffd700', fontWeight: 'bold', marginBottom: '5px'}}>50,000+</h3>
              <p style={{fontSize: '18px', color: 'white'}}>Happy Customers</p>
            </div>
            <div>
              <h3 style={{fontSize: '32px', color: '#ffd700', fontWeight: 'bold', marginBottom: '5px'}}>1000+</h3>
              <p style={{fontSize: '18px', color: 'white'}}>Products Available</p>
            </div>
            <div>
              <h3 style={{fontSize: '32px', color: '#ffd700', fontWeight: 'bold', marginBottom: '5px'}}>4.8★</h3>
              <p style={{fontSize: '18px', color: 'white'}}>Customer Rating</p>
            </div>
            <div>
              <h3 style={{fontSize: '32px', color: '#ffd700', fontWeight: 'bold', marginBottom: '5px'}}>24/7</h3>
              <p style={{fontSize: '18px', color: 'white'}}>Customer Support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;