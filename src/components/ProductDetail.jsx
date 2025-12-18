import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../utils/api';
import { useState, useEffect } from 'react';
import { productAPI } from '../services/api';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [useBackend, setUseBackend] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  useEffect(() => {
    fetchProduct();
  }, [id]);
  
  const fetchProduct = async () => {
    try {
      const data = await productAPI.getProducts();
      if (data && data.length > 0) {
        const foundProduct = data.find(p => p._id === id);
        if (foundProduct) {
          setProduct(foundProduct);
          setUseBackend(true);
          return;
        }
      }
    } catch (error) {
      console.log('Using static data - backend not available');
    }
    
    // Fallback to static data
    const staticProduct = products.find(p => p.id === parseInt(id));
    setProduct(staticProduct);
  };
  const [reviews, setReviews] = useState([
    { id: 1, name: 'John Doe', rating: 5, comment: 'Excellent product! Highly recommended.', date: '2024-01-15' },
    { id: 2, name: 'Sarah Smith', rating: 4, comment: 'Good quality and fast delivery.', date: '2024-01-10' },
    { id: 3, name: 'Mike Johnson', rating: 5, comment: 'Amazing performance and build quality!', date: '2024-01-05' }
  ]);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });
  
  const productImages = [
    product?.image,
    product?.image?.replace('?random=1', '?random=2'),
    product?.image?.replace('?random=1', '?random=3'),
    product?.image?.replace('?random=1', '?random=4')
  ];

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const productId = useBackend ? product._id : product.id;
    const exists = cart.find(item => (useBackend ? item._id : item.id) === productId);
    if (!exists) {
      cart.push(product);
      localStorage.setItem('cart', JSON.stringify(cart));
      alert('Added to Cart!');
    } else {
      alert('Item already in cart!');
    }
  };

  const buyNow = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const productId = useBackend ? product._id : product.id;
    const exists = cart.find(item => (useBackend ? item._id : item.id) === productId);
    if (!exists) {
      cart.push(product);
      localStorage.setItem('cart', JSON.stringify(cart));
    }
    navigate('/checkout');
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (newReview.name && newReview.comment) {
      const review = {
        id: reviews.length + 1,
        ...newReview,
        date: new Date().toISOString().split('T')[0]
      };
      setReviews([review, ...reviews]);
      setNewReview({ name: '', rating: 5, comment: '' });
    }
  };

  if (!product) {
    return <div style={{padding: '40px', textAlign: 'center'}}>Product not found</div>;
  }

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', padding: '40px'}}>
      <Link to="/products" style={{display: 'inline-block', marginBottom: '20px', padding: '10px 20px', backgroundColor: '#3498db', color: 'white', textDecoration: 'none', borderRadius: '8px'}}>← Back to Products</Link>
      <div style={{backgroundColor: 'white', borderRadius: '20px', padding: '40px', maxWidth: '1000px', margin: '0 auto', boxShadow: '0 20px 60px rgba(0,0,0,0.1)'}}>
        <div style={{display: 'flex', gap: '40px', flexWrap: 'wrap'}}>
          <div style={{position: 'relative', width: '400px', height: '400px'}}>
            <img src={productImages[currentImageIndex]} alt={product.name} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '15px'}} />
            <button onClick={prevImage} style={{position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', fontSize: '18px'}}>‹</button>
            <button onClick={nextImage} style={{position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', fontSize: '18px'}}>›</button>
            <div style={{position: 'absolute', bottom: '15px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px'}}>
              {productImages.map((_, index) => (
                <div key={index} onClick={() => setCurrentImageIndex(index)} style={{width: '12px', height: '12px', borderRadius: '50%', backgroundColor: currentImageIndex === index ? 'white' : 'rgba(255,255,255,0.5)', cursor: 'pointer'}}></div>
              ))}
            </div>
          </div>
          <div style={{flex: 1}}>
            <h1 style={{fontSize: '36px', color: '#2c3e50', marginBottom: '20px'}}>{product.name}</h1>
            {product.rating && (
              <div style={{display: 'flex', alignItems: 'center', marginBottom: '20px'}}>
                <div style={{fontSize: '24px', marginRight: '10px'}}>{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}</div>
                <span style={{fontSize: '20px', color: '#f39c12', fontWeight: 'bold'}}>{product.rating}/5</span>
              </div>
            )}
            <div style={{marginBottom: '20px'}}>
              <p style={{fontSize: '32px', color: '#27ae60', fontWeight: 'bold', marginBottom: '10px'}}>₹{product.price}</p>
              {!useBackend && product.price > 100000 && <div style={{backgroundColor: '#e74c3c', color: 'white', padding: '8px 15px', borderRadius: '20px', display: 'inline-block', fontSize: '14px', fontWeight: 'bold'}}>🎉 Get 15% OFF when you buy ₹1,00,000+ worth items!</div>}
              {!useBackend && product.price > 50000 && product.price <= 100000 && <div style={{backgroundColor: '#f39c12', color: 'white', padding: '8px 15px', borderRadius: '20px', display: 'inline-block', fontSize: '14px', fontWeight: 'bold'}}>🔥 Get 10% OFF when you buy ₹50,000+ worth items!</div>}
              {!useBackend && product.price > 25000 && product.price <= 50000 && <div style={{backgroundColor: '#27ae60', color: 'white', padding: '8px 15px', borderRadius: '20px', display: 'inline-block', fontSize: '14px', fontWeight: 'bold'}}>💰 Get 5% OFF when you buy ₹25,000+ worth items!</div>}
            </div>
            <p style={{fontSize: '18px', color: '#7f8c8d', lineHeight: '1.6', marginBottom: '20px'}}>{product.description}</p>
            
            {!useBackend && (
              <div style={{backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '10px', marginBottom: '20px'}}>
                <div style={{marginBottom: '15px'}}>
                  <h4 style={{fontSize: '18px', color: '#2c3e50', marginBottom: '8px', fontWeight: 'bold'}}>⚙️ Warranty</h4>
                  <p style={{fontSize: '16px', color: '#27ae60'}}>{product.warranty || '1 Year Manufacturer Warranty'}</p>
                </div>
                <div style={{marginBottom: '15px'}}>
                  <h4 style={{fontSize: '18px', color: '#2c3e50', marginBottom: '8px', fontWeight: 'bold'}}>🔄 Exchange Offer</h4>
                  <p style={{fontSize: '16px', color: '#e67e22'}}>{product.exchange || 'Up to ₹20,000 off on exchange'}</p>
                </div>
                <div>
                  <h4 style={{fontSize: '18px', color: '#2c3e50', marginBottom: '8px', fontWeight: 'bold'}}>🎁 Special Offers</h4>
                  <p style={{fontSize: '16px', color: '#8e44ad'}}>Free delivery • EMI available • No cost EMI on select cards</p>
                </div>
              </div>
            )}
            <div style={{display: 'flex', gap: '20px'}}>
              <button onClick={addToCart} style={{padding: '16px 40px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '10px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer'}}>Add to Cart</button>
              <button onClick={buyNow} style={{padding: '16px 40px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '10px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer'}}>Buy Now</button>
            </div>
          </div>
        </div>
        
        {/* Customer Reviews Section */}
        <div style={{marginTop: '60px'}}>
          <h2 style={{fontSize: '32px', color: '#2c3e50', marginBottom: '30px', fontWeight: 'bold'}}>💬 Customer Reviews</h2>
          
          {/* Add Review Form */}
          <div style={{backgroundColor: '#f8f9fa', padding: '30px', borderRadius: '15px', marginBottom: '30px'}}>
            <h3 style={{fontSize: '24px', color: '#2c3e50', marginBottom: '20px', fontWeight: 'bold'}}>Write a Review</h3>
            <form onSubmit={handleReviewSubmit}>
              <div style={{display: 'flex', gap: '20px', marginBottom: '20px'}}>
                <div style={{flex: 1}}>
                  <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Your Name</label>
                  <input type="text" value={newReview.name} onChange={(e) => setNewReview({...newReview, name: e.target.value})} required style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} placeholder="Enter your name" />
                </div>
                <div style={{width: '150px'}}>
                  <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Rating</label>
                  <select value={newReview.rating} onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})} style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}}>
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                    <option value={2}>2 Stars</option>
                    <option value={1}>1 Star</option>
                  </select>
                </div>
              </div>
              <div style={{marginBottom: '20px'}}>
                <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Your Review</label>
                <textarea value={newReview.comment} onChange={(e) => setNewReview({...newReview, comment: e.target.value})} required rows="4" style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px', resize: 'vertical'}} placeholder="Share your experience with this product..."></textarea>
              </div>
              <button type="submit" style={{padding: '12px 30px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer'}}>Submit Review</button>
            </form>
          </div>
          
          {/* Reviews List */}
          <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
            {reviews.map(review => (
              <div key={review.id} style={{backgroundColor: 'white', padding: '25px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)', border: '1px solid #e0e0e0'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px'}}>
                  <div>
                    <h4 style={{fontSize: '18px', color: '#2c3e50', marginBottom: '5px', fontWeight: 'bold'}}>{review.name}</h4>
                    <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                      <div style={{fontSize: '16px', color: '#f39c12'}}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
                      <span style={{fontSize: '14px', color: '#7f8c8d'}}>{review.date}</span>
                    </div>
                  </div>
                </div>
                <p style={{fontSize: '16px', color: '#2c3e50', lineHeight: '1.6', margin: 0}}>{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
