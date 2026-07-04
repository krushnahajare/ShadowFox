import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Card, CardContent } from '../components/ui/Card';
import { DollarSign, Package, ShoppingCart } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { productAPI, marketAPI } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

import { useLanguage } from '../context/LanguageContext';

const Dashboard = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const tab = searchParams.get('tab') || 'dashboard';

  // State for Add Product Form
  const [productForm, setProductForm] = useState({ name: '', price: '', quantity: '', category: '' });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // State for Market Trends (Analytics)
  const [marketTrends, setMarketTrends] = useState(null);

  useEffect(() => {
    // Basic Auth Check
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
       navigate('/login');
    }

    // Fetch Market Analytics if on dashboard
    if (tab === 'dashboard' || tab === 'analytics') {
       fetchMarketData();
     }
  }, [navigate, tab]);

  const fetchMarketData = async () => {
    try {
      const res = await marketAPI.getTrends();
      setMarketTrends(res.data);
    } catch (err) {
      console.error("Error fetching market data", err);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const formData = new FormData();
    formData.append('name', productForm.name);
    formData.append('price', productForm.price);
    formData.append('quantity', productForm.quantity);
    formData.append('category', productForm.category);
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      await productAPI.addProduct(formData);
      setMessage({ type: 'success', text: 'market.successAdded' });
      setProductForm({ name: '', price: '', quantity: '', category: '' });
      setImageFile(null);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to add product. Make sure you are logged in.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 capitalize">
          {tab === 'dashboard' ? t('nav.dashboard') :
           tab === 'add' ? t('market.addNewProduct') :
           tab === 'products' ? t('dashboard.myProducts') :
           tab === 'analytics' ? t('dashboard.analytics') : tab}
        </h1>

        {(tab === 'dashboard' || tab === 'analytics') && (
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, staggerChildren: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <Card className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white border-none shadow-emerald-500/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-emerald-50 text-sm font-semibold tracking-wide uppercase">{t('nav.dashboard')} - Balance</p>
                        <h3 className="text-3xl font-black mt-1 tracking-tight">$12,450.00</h3>
                      </div>
                      <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                        <DollarSign className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Card animate={true} whileHover={{ y: -2 }}>
                  <CardContent className="p-6 flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm font-semibold tracking-wide uppercase">{t('dashboard.myProducts')}</p>
                      <h3 className="text-3xl font-black text-gray-900 mt-1 tracking-tight">24</h3>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-2xl">
                      <Package className="h-7 w-7 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Card animate={true} whileHover={{ y: -2 }}>
                  <CardContent className="p-6 flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm font-semibold tracking-wide uppercase">{t('dashboard.priceTrends')}</p>
                      <h3 className="text-3xl font-black text-gray-900 mt-1 tracking-tight">Active</h3>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-2xl">
                      <ShoppingCart className="h-7 w-7 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 tracking-tight">{t('dashboard.priceTrends')}</h3>
                  {marketTrends ? (
                     <div className="h-72 mt-4">
                       <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={marketTrends.trends?.map(t => ({ name: t.crop, change: parseFloat(t.percentage) }))}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontWeight: 500}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `${value}%`} tick={{fill: '#6B7280', fontWeight: 500}} dx={-10} />
                            <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -1px rgb(0 0 0 / 0.06)'}} />
                            <Bar dataKey="change" fill="#10B981" radius={[6, 6, 0, 0]} />
                          </BarChart>
                       </ResponsiveContainer>
                     </div>
                  ) : (
                    <div className="flex items-end justify-between h-72 w-full gap-4 pt-10">
                       {[...Array(6)].map((_, i) => (
                         <motion.div 
                           key={i} 
                           animate={{ opacity: [0.5, 1, 0.5] }}
                           transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
                           className="bg-gray-100 rounded-t-md w-full"
                           style={{ height: `${Math.random() * 60 + 20}%` }}
                         ></motion.div>
                       ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        )}

        {tab === 'add' && (
          <Card className="max-w-2xl">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">{t('market.addNewProduct')}</h2>
              
              {message.text && (
                 <div className={`p-4 mb-6 rounded-md ${message.type === 'success' ? 'bg-green-50 text-green-800 border bg-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                    {message.text.includes('.') ? t(message.text) : message.text}
                 </div>
              )}

              <form className="space-y-6" onSubmit={handleProductSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label={t('market.productName')} required value={productForm.name} onChange={(e) => setProductForm({...productForm, name: e.target.value})} placeholder="e.g. Organic Apples" />
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('market.category')}</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                      value={productForm.category}
                      onChange={(e) => setProductForm({...productForm, category: e.target.value})}
                      required
                    >
                      <option value="">{t('market.category')}</option>
                      <option value="Vegetables">{t('market.vegetables')}</option>
                      <option value="Fruits">{t('market.fruits')}</option>
                      <option value="Grains">{t('market.grains')}</option>
                      <option value="Other">{t('market.other')}</option>
                    </select>
                  </div>
                  <Input label={`${t('market.price')} (${t('market.kg')})`} type="number" required value={productForm.price} onChange={(e) => setProductForm({...productForm, price: e.target.value})} placeholder="0.00" />
                  <Input label={`${t('market.quantity')} (${t('market.kg')})`} type="number" required value={productForm.quantity} onChange={(e) => setProductForm({...productForm, quantity: e.target.value})} placeholder="100" />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700">{t('market.image')}</label>
                  <input type="file" required accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm" />
                </div>

                <div className="pt-4 flex justify-end">
                   <Button type="submit" disabled={loading}>
                     {loading ? t('market.submit') + '...' : t('market.submit')}
                   </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
