import { useState } from 'react';
import { Upload, AlertCircle, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { aiAPI } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

const AIDetection = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const { t } = useLanguage();

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null); // clear previous results
      setError(null);
    }
  };

  const handeAnalysis = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    
    // Package into FormData specifically for Multer backend
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await aiAPI.detectDisease(formData);
      setResult(res.data.analysis); // Server returns analysis object mapping correctly natively
    } catch (err) {
      console.error(err);
      setError(t('ai.failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900">{t('ai.title')}</h1>
        <p className="text-gray-500 mt-2">{t('ai.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-2 border-dashed border-gray-300 hover:border-emerald-500 transition-colors">
          <CardContent className="h-full flex flex-col items-center justify-center p-8">
            {preview ? (
              <div className="relative w-full aspect-square rounded-lg overflow-hidden">
                <img src={preview} alt="Crop preview" className="w-full h-full object-cover" />
                <button 
                  onClick={() => { setFile(null); setPreview(null); }}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full text-xs"
                >
                  Clear
                </button>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center w-full">
                <div className="h-20 w-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                  <Upload className="h-10 w-10" />
                </div>
                <span className="text-lg font-medium text-gray-900">{t('ai.clickToUpload')}</span>
                <span className="text-sm text-gray-500 mt-1">{t('ai.uploadLimits')}</span>
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
            )}
            
            {preview && !result && (
              <Button onClick={handeAnalysis} disabled={loading} className="mt-6 w-full py-3 text-lg">
                {loading ? t('ai.analyzing') : t('ai.analyzeBtn')}
              </Button>
            )}
            
            {error && (
               <p className="text-red-500 text-sm mt-4 font-medium">{error}</p>
            )}
          </CardContent>
        </Card>

        <div>
          {loading ? (
             <Card className="h-full flex flex-col items-center justify-center p-8 bg-emerald-50/50">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mb-4"></div>
               <p className="text-emerald-700 font-medium animate-pulse">{t('ai.scanning')}</p>
             </Card>
          ) : result ? (
             <Card className="h-full overflow-hidden">
                <div className={`p-6 text-white ${result.disease === 'Healthy' ? 'bg-green-500' : 'bg-amber-500'}`}>
                   <div className="flex items-center gap-3 mb-2">
                     {result.disease === 'Healthy' ? <CheckCircle className="h-8 w-8" /> : <AlertCircle className="h-8 w-8" />}
                     <h2 className="text-2xl font-bold">{t('ai.complete')}</h2>
                   </div>
                   <p className="opacity-90">{t('ai.confidence')}: {result.confidence}</p>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{t('ai.detected')}: {result.disease}</h3>
                  <div className="bg-gray-50 p-4 rounded-lg mt-4 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">{t('ai.action')}</h4>
                    <p className="text-gray-700">{result.solution}</p>
                  </div>
                  
                  <Button variant="secondary" className="w-full mt-6" onClick={() => { setFile(null); setPreview(null); setResult(null); }}>
                    {t('ai.scanAnother')}
                  </Button>
                </CardContent>
             </Card>
          ) : (
            <Card className="h-full flex flex-col items-center justify-center p-8 bg-gray-50 text-center border border-gray-200">
               <AlertCircle className="h-12 w-12 text-gray-400 mb-4" />
               <h3 className="text-lg font-medium text-gray-900">{t('ai.noAnalysis')}</h3>
               <p className="text-sm text-gray-500 mt-2">{t('ai.noAnalysisDesc')}</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIDetection;
