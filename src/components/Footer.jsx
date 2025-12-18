function Footer() {
  return (
    <footer style={{backgroundColor: '#34495e', color: 'white', padding: '40px 20px', marginTop: 'auto'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto', textAlign: 'center'}}>
        <h3 style={{marginBottom: '20px', fontSize: '24px'}}>TechStore</h3>
        <p style={{marginBottom: '20px', color: '#bdc3c7'}}>Your Premium Electronics Destination</p>
        <div style={{display: 'flex', justifyContent: 'center', gap: '30px', marginBottom: '20px'}}>
          <a href="#" style={{color: '#bdc3c7', textDecoration: 'none'}}>About Us</a>
          <a href="#" style={{color: '#bdc3c7', textDecoration: 'none'}}>Contact</a>
          <a href="#" style={{color: '#bdc3c7', textDecoration: 'none'}}>Privacy Policy</a>
        </div>
        <p style={{color: '#95a5a6', fontSize: '14px'}}>© 2024 TechStore. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
