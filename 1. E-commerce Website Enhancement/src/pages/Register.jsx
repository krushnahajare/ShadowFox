import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf, ShoppingBag } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { authAPI } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

const Register = () => {
  const [role, setRole] = useState('farmer'); // farmer or buyer
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t, lang } = useLanguage();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
       return setError(lang === 'en' ? 'Passwords do not match' : lang === 'hi' ? 'पासवर्ड मेल नहीं खाते' : 'पासवर्ड जुळत नाहीत');
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await authAPI.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: role
      });

      // Save credentials and login
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      
      // Route appropriately
      if (response.data.role === 'farmer') {
         navigate('/dashboard');
      } else {
         navigate('/marketplace');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="max-w-md w-full p-8 border-t-4 border-emerald-500">
        <div className="text-center mb-8">
          <Leaf className="mx-auto h-12 w-12 text-emerald-600" />
          <h2 className="mt-4 text-3xl font-extrabold text-gray-900">{t('auth.registerTitle')}</h2>
          <p className="mt-2 text-sm text-gray-600">
            {lang === 'en' ? 'Join the AgriSmart network' : lang === 'hi' ? 'एग्रीस्मार्ट नेटवर्क में शामिल हों' : 'अॅग्रीस्मार्ट नेटवर्कमध्ये सामील व्हा'}
          </p>
        </div>
        
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-6">
            <div className="flex gap-4 p-1 bg-gray-100 rounded-lg">
              <button
                type="button"
                onClick={() => setRole('farmer')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${role === 'farmer' ? 'bg-white shadow-sm text-emerald-700' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Leaf className="h-4 w-4" />
                {t('auth.farmer')}
              </button>
              <button
                type="button"
                onClick={() => setRole('buyer')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${role === 'buyer' ? 'bg-white shadow-sm text-teal-700' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <ShoppingBag className="h-4 w-4" />
                {t('auth.buyer')}
              </button>
            </div>

            <div className="space-y-4">
              <Input label={t('auth.name')} type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="John Doe" required />
              <Input label={t('auth.email')} type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="you@example.com" required />
              <Input label={t('auth.password')} type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} placeholder="••••••••" required />
              <Input label={lang === 'en' ? 'Confirm Password' : lang === 'hi' ? 'पासवर्ड की पुष्टि करें' : 'पासवर्डची खात्री करा'} type="password" value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} placeholder="••••••••" required />
            </div>

            {error && <div className="p-3 bg-red-50 relative rounded-md border border-red-200">
                <p className="text-sm text-red-600 font-medium">{error}</p>
            </div>}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? t('auth.registerBtn') + '...' : t('auth.registerBtn')}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            {t('auth.haveAccount')}{' '}
            <Link to="/login" className="font-medium text-emerald-600 hover:text-emerald-500">
              {t('nav.login')}
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
