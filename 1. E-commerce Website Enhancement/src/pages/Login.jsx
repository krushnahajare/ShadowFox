import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { authAPI } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { t, lang } = useLanguage();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await authAPI.login({ email, password });
      
      // Save data locally
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      
      // Redirect based on role
      if (response.data.role === 'farmer') {
         navigate('/dashboard');
      } else {
         navigate('/marketplace');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="max-w-md w-full space-y-8 p-8 border-t-4 border-emerald-500">
        <div className="text-center">
          <Leaf className="mx-auto h-12 w-12 text-emerald-600" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">{t('auth.loginTitle')}</h2>
          <p className="mt-2 text-sm text-gray-600">
            {lang === 'en' ? 'Sign in to your account' : lang === 'hi' ? 'अपने खाते में साइन इन करें' : 'आपल्या खात्यात लॉग इन करा'}
          </p>
        </div>
        <CardContent>
          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="space-y-4">
              <Input
                label={t('auth.email')}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
              <Input
                label={t('auth.password')}
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            {error && <div className="p-3 bg-red-50 relative rounded-md border border-red-200">
                <p className="text-sm text-red-600 font-medium">{error}</p>
            </div>}

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                  {lang === 'en' ? 'Remember me' : lang === 'hi' ? 'मुझे याद रखें' : 'माझी आठवण ठेवा'}
                </label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-medium text-emerald-600 hover:text-emerald-500">
                  {lang === 'en' ? 'Forgot password?' : lang === 'hi' ? 'पासवर्ड भूल गए?' : 'पासवर्ड विसरलात?'}
                </a>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? t('auth.loginBtn') + '...' : t('auth.loginBtn')}
            </Button>
          </form>
          
          <p className="mt-6 text-center text-sm text-gray-600">
            {t('auth.noAccount')}{' '}
            <Link to="/register" className="font-medium text-emerald-600 hover:text-emerald-500">
              {t('nav.register')}
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
