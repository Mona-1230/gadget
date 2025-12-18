function Contact() {
  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #fab1a0 0%, #e17055 100%)', padding: '40px 20px'}}>
      <div style={{maxWidth: '1000px', margin: '0 auto'}}>
        <h1 style={{textAlign: 'center', fontSize: '56px', color: 'white', marginBottom: '60px', fontWeight: 'bold'}}>Contact Us</h1>
        
        <div style={{display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', marginBottom: '60px'}}>
          <div style={{backgroundColor: 'white', padding: '40px', borderRadius: '20px', width: '300px', textAlign: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.2)'}}>
            <div style={{fontSize: '64px', marginBottom: '20px'}}>📧</div>
            <h3 style={{fontSize: '28px', color: '#2d3436', marginBottom: '15px'}}>Email</h3>
            <p style={{fontSize: '20px', color: '#636e72'}}>support@techstore.com</p>
            <p style={{fontSize: '18px', color: '#636e72', marginTop: '10px'}}>sales@techstore.com</p>
          </div>
          
          <div style={{backgroundColor: 'white', padding: '40px', borderRadius: '20px', width: '300px', textAlign: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.2)'}}>
            <div style={{fontSize: '64px', marginBottom: '20px'}}>📞</div>
            <h3 style={{fontSize: '28px', color: '#2d3436', marginBottom: '15px'}}>Phone</h3>
            <p style={{fontSize: '20px', color: '#636e72'}}>+91 1800-123-4567</p>
            <p style={{fontSize: '18px', color: '#636e72', marginTop: '10px'}}>+91 9876543210</p>
          </div>
          
          <div style={{backgroundColor: 'white', padding: '40px', borderRadius: '20px', width: '300px', textAlign: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.2)'}}>
            <div style={{fontSize: '64px', marginBottom: '20px'}}>📍</div>
            <h3 style={{fontSize: '28px', color: '#2d3436', marginBottom: '15px'}}>Address</h3>
            <p style={{fontSize: '18px', color: '#636e72'}}>123 Tech Street, Electronic City, Bangalore - 560100</p>
          </div>
        </div>

        <div style={{backgroundColor: 'white', padding: '50px', borderRadius: '20px', boxShadow: '0 15px 40px rgba(0,0,0,0.2)'}}>
          <h2 style={{textAlign: 'center', fontSize: '36px', color: '#2d3436', marginBottom: '40px'}}>Send Us a Message</h2>
          <form style={{maxWidth: '600px', margin: '0 auto'}}>
            <div style={{marginBottom: '25px'}}>
              <input type="text" placeholder="Your Name" required style={{width: '100%', padding: '15px', border: '2px solid #dfe6e9', borderRadius: '10px', fontSize: '18px'}} />
            </div>
            <div style={{marginBottom: '25px'}}>
              <input type="email" placeholder="Your Email" required style={{width: '100%', padding: '15px', border: '2px solid #dfe6e9', borderRadius: '10px', fontSize: '18px'}} />
            </div>
            <div style={{marginBottom: '25px'}}>
              <textarea placeholder="Your Message" rows="5" required style={{width: '100%', padding: '15px', border: '2px solid #dfe6e9', borderRadius: '10px', fontSize: '18px', resize: 'vertical'}}></textarea>
            </div>
            <button type="submit" style={{width: '100%', padding: '18px', backgroundColor: '#e17055', color: 'white', border: 'none', borderRadius: '10px', fontSize: '20px', fontWeight: 'bold', cursor: 'pointer'}}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
