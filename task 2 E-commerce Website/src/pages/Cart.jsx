import { useState } from 'react';
import { Minus, Plus, Trash2, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { orderAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const { t, lang } = useLanguage();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const delivery = 5.00;
  const total = subtotal + delivery;

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);

    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
       setError(lang === 'en' ? 'You must be logged in to place an order.' : lang === 'hi' ? 'ऑर्डर करने के लिए आपको लॉग इन होना चाहिए।' : 'ऑर्डर देण्यासाठी तुम्ही लॉग इन असणे आवश्यक आहे.');
       setLoading(false);
       return;
    }

    // Format items for backend Order schema
    const orderItems = cart.map(item => ({
       product: item.product, // _id of the product
       quantity: item.quantity,
       priceAtPurchase: item.price
     }));

    try {
      await orderAPI.createOrder({
        items: orderItems,
        totalPrice: total
      });
      
      setSuccess(true);
      clearCart();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Ensure product IDs are valid.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
       <div className="max-w-3xl mx-auto px-4 py-16 text-center">
         <CheckCircle className="h-24 w-24 text-emerald-500 mx-auto mb-6" />
         <h1 className="text-4xl font-bold text-gray-900 mb-4">
           {lang === 'en' ? 'Order Confirmed!' : lang === 'hi' ? 'ऑर्डर की पुष्टि हो गई!' : 'ऑर्डरची खात्री झाली!'}
         </h1>
         <p className="text-gray-600 mb-8 text-lg">
           {lang === 'en' ? 'Thank you for your purchase. The farmer has been notified.' : lang === 'hi' ? 'आपकी खरीद के लिए धन्यवाद। किसान को सूचित कर दिया गया है।' : 'तुमच्या खरेदीबद्दल धन्यवाद. शेतकऱ्याला सूचित करण्यात आले आहे.'}
         </p>
         <Button onClick={() => window.location.href='/marketplace'}>
           {lang === 'en' ? 'Continue Shopping' : lang === 'hi' ? 'खरीदारी जारी रखें' : 'खरेदी चालू ठेवा'}
         </Button>
       </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('cart.title')}</h1>
      
      {error && (
         <div className="p-4 mb-6 bg-red-50 text-red-700 border border-red-200 rounded-lg">
            {error}
         </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-grow space-y-4">
          {cart.length === 0 ? (
             <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
                <p className="text-gray-500 text-lg">{t('cart.empty')}</p>
             </div>
          ) : (
            cart.map((item, idx) => (
              <Card key={idx} className="overflow-visible">
                <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-6">
                  {item.image && <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg shadow-sm bg-gray-100" />}
                  
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                    <p className="text-emerald-600 font-medium">₹{item.price?.toFixed(2)}</p>
                  </div>
                  
                  <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-lg border border-gray-200">
                    <button 
                      onClick={() => updateQuantity(item.product, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="p-1 hover:bg-white rounded shadow-sm text-gray-500 hover:text-emerald-600 transition-colors disabled:opacity-50 disabled:hover:text-gray-500 disabled:hover:bg-transparent"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center font-semibold text-gray-900">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.product, item.quantity + 1)}
                      className="p-1 hover:bg-white rounded shadow-sm text-gray-500 hover:text-emerald-600 transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="text-right w-24">
                    <p className="font-bold text-lg text-gray-900">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  
                  <button 
                    onClick={() => removeFromCart(item.product)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        <div className="w-full lg:w-96">
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                {lang === 'en' ? 'Order Summary' : lang === 'hi' ? 'ऑर्डर सारांश' : 'ऑर्डरचा सारांश'}
              </h2>
              
              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>{lang === 'en' ? 'Subtotal' : lang === 'hi' ? 'उप-योग' : 'उपएकूण'}</span>
                  <span className="font-medium text-gray-900">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{lang === 'en' ? 'Delivery Estimate' : lang === 'hi' ? 'वितरण शुल्क (अनुमानित)' : 'वितरण अंदाज'}</span>
                  <span className="font-medium text-gray-900">₹{cart.length > 0 ? delivery.toFixed(2) : '0.00'}</span>
                </div>
                
                <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                  <span className="text-base font-bold text-gray-900">{t('cart.total')}</span>
                  <span className="text-2xl font-black text-emerald-600">₹{cart.length > 0 ? total.toFixed(2) : '0.00'}</span>
                </div>
              </div>
              
              <Button 
                 className="w-full mt-8 py-3 text-lg rounded-xl"
                 onClick={handleCheckout}
                 disabled={loading || cart.length === 0}
              >
                {loading ? (lang === 'en' ? 'Processing...' : lang === 'hi' ? 'प्रक्रिया जारी है...' : 'प्रक्रिया सुरू आहे...') : t('cart.checkout')}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Cart;
