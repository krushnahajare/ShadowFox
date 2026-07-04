import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    nav: {
      marketplace: "Marketplace",
      aiDetection: "AI Detection",
      dashboard: "Dashboard",
      searchPlaceholder: "Search products...",
      login: "Login",
      register: "Register"
    },
    home: {
      title: "Smart Agriculture for Farmers",
      subtitle: "Empower your farming with AI-driven disease detection, real-time market trends, and a direct marketplace.",
      getStarted: "Get Started",
      featureAiTitle: "AI Disease Diagnosis",
      featureAiDesc: "Scan your crop leaves and identify diseases instantly with smart AI recommendations.",
      featureMarketTitle: "Direct Marketplace",
      featureMarketDesc: "Buy and sell organic farm products directly, eliminating middleman costs.",
      featureDashboardTitle: "Market Insights",
      featureDashboardDesc: "Track crop demand, price history, and localized market insights for better decisions."
    },
    ai: {
      title: "AI Disease Detection",
      subtitle: "Upload a picture of your crop leaf for instant AI analysis.",
      clickToUpload: "Click to upload",
      uploadLimits: "SVG, PNG, JPG or GIF (max. 10MB)",
      analyzeBtn: "Analyze Image",
      analyzing: "Analyzing with AI...",
      scanning: "Our AI is scanning your image...",
      noAnalysis: "No Analysis Yet",
      noAnalysisDesc: "Upload an image and click analyze to see results here.",
      complete: "Analysis Complete",
      confidence: "Confidence Score",
      detected: "Detected",
      action: "Recommended Action:",
      scanAnother: "Scan Another Image",
      failed: "Failed to reach AI detection service."
    },
    market: {
      title: "Crop Marketplace",
      all: "All",
      vegetables: "Vegetables",
      fruits: "Fruits",
      grains: "Grains",
      other: "Other",
      price: "Price",
      quantity: "Qty Available",
      kg: "kg",
      addToCart: "Add to Cart",
      outOfStock: "Out of Stock",
      addNewProduct: "Add New Product",
      productName: "Product Name",
      pricePerKg: "Price per kg ($)",
      quantityKg: "Quantity (kg)",
      category: "Category",
      image: "Product Image",
      submit: "Submit Product",
      cancel: "Cancel",
      successAdded: "Product added successfully!"
    },
    dashboard: {
      title: "Analytics Dashboard",
      subtitle: "Localized insights and price trends to help you optimize profits.",
      priceTrends: "Crop Price Trends",
      demandForecast: "Market Demand Forecast",
      insightsTitle: "AI Market Insights",
      crop: "Crop",
      priceHistory: "Price History",
      location: "Location",
      demandLevel: "Demand Level",
      high: "High",
      medium: "Medium",
      low: "Low",
      myProducts: "My Products",
      analytics: "Analytics"
    },
    cart: {
      title: "Your Cart",
      empty: "Your cart is empty",
      emptyDesc: "Explore the marketplace to add fresh products.",
      total: "Total",
      checkout: "Proceed to Checkout",
      remove: "Remove",
      orderSuccess: "Order placed successfully!"
    },
    auth: {
      loginTitle: "Welcome Back",
      registerTitle: "Create Account",
      name: "Full Name",
      email: "Email Address",
      password: "Password",
      role: "I am a...",
      farmer: "Farmer (Seller)",
      buyer: "Buyer / Consumer",
      loginBtn: "Sign In",
      registerBtn: "Sign Up",
      noAccount: "Don't have an account?",
      haveAccount: "Already have an account?"
    }
  },
  hi: {
    nav: {
      marketplace: "बाज़ार (मार्केट)",
      aiDetection: "एआई रोग पहचान",
      dashboard: "डैशबोर्ड",
      searchPlaceholder: "उत्पाद खोजें...",
      login: "लॉगिन",
      register: "पंजीकरण"
    },
    home: {
      title: "किसानों के लिए स्मार्ट कृषि",
      subtitle: "एआई-संचालित रोग पहचान, वास्तविक समय बाजार रुझान और प्रत्यक्ष बाज़ार के साथ अपनी खेती को सशक्त बनाएं।",
      getStarted: "शुरू करें",
      featureAiTitle: "एआई रोग निदान",
      featureAiDesc: "अपनी फसलों के पत्तों को स्कैन करें और स्मार्ट एआई सिफारिशों के साथ तुरंत बीमारियों की पहचान करें।",
      featureMarketTitle: "प्रत्यक्ष बाज़ार",
      featureMarketDesc: "बिचौलियों की लागत को समाप्त करते हुए, सीधे जैविक कृषि उत्पाद खरीदें और बेचें।",
      featureDashboardTitle: "बाजार अंतर्दृष्टि",
      featureDashboardDesc: "बेहतर निर्णयों के लिए फसल की मांग, मूल्य इतिहास और स्थानीय बाजार अंतर्दृष्टि को ट्रैक करें।"
    },
    ai: {
      title: "एआई फसल रोग पहचान",
      subtitle: "त्वरित एआई विश्लेषण के लिए अपनी फसल की पत्ती की तस्वीर अपलोड करें।",
      clickToUpload: "अपलोड करने के लिए क्लिक करें",
      uploadLimits: "SVG, PNG, JPG या GIF (अधिकतम 10MB)",
      analyzeBtn: "छवि का विश्लेषण करें",
      analyzing: "एआई के साथ विश्लेषण हो रहा है...",
      scanning: "हमारा एआई आपकी छवि को स्कैन कर रहा है...",
      noAnalysis: "अभी तक कोई विश्लेषण नहीं",
      noAnalysisDesc: "परिणाम देखने के लिए एक छवि अपलोड करें और विश्लेषण पर क्लिक करें।",
      complete: "विश्लेषण पूरा हुआ",
      confidence: "विश्वास स्कोर (कॉन्फिडेंस)",
      detected: "पहचान की गई",
      action: "अनुशंसित कार्रवाई (इलाज):",
      scanAnother: "दूसरी छवि स्कैन करें",
      failed: "एआई पहचान सेवा तक पहुंचने में विफल।"
    },
    market: {
      title: "फसल बाज़ार",
      all: "सभी",
      vegetables: "सब्जियां",
      fruits: "फल",
      grains: "अनाज",
      other: "अन्य",
      price: "कीमत",
      quantity: "उपलब्ध मात्रा",
      kg: "किग्रा",
      addToCart: "कार्ट में जोड़ें",
      outOfStock: "स्टॉक में नहीं है",
      addNewProduct: "नया उत्पाद जोड़ें",
      productName: "उत्पाद का नाम",
      pricePerKg: "प्रति किग्रा मूल्य (₹)",
      quantityKg: "मात्रा (किग्रा)",
      category: "श्रेणी",
      image: "उत्पाद की तस्वीर",
      submit: "उत्पाद सबमिट करें",
      cancel: "रद्द करें",
      successAdded: "उत्पाद सफलतापूर्वक जोड़ा गया!"
    },
    dashboard: {
      title: "विश्लेषण डैशबोर्ड",
      subtitle: "आपको मुनाफा बढ़ाने में मदद करने के लिए स्थानीय अंतर्दृष्टि और मूल्य रुझान।",
      priceTrends: "फसल मूल्य रुझान",
      demandForecast: "बाजार मांग पूर्वानुमान",
      insightsTitle: "एआई बाजार अंतर्दृष्टि",
      crop: "फसल",
      priceHistory: "मूल्य इतिहास",
      location: "स्थान",
      demandLevel: "मांग का स्तर",
      high: "उच्च",
      medium: "मध्यम",
      low: "निम्न",
      myProducts: "मेरे उत्पाद",
      analytics: "विश्लेषण"
    },
    cart: {
      title: "आपकी कार्ट",
      empty: "आपकी कार्ट खाली है",
      emptyDesc: "ताजा उत्पादों को जोड़ने के लिए बाज़ार देखें।",
      total: "कुल",
      checkout: "चेकआउट के लिए आगे बढ़ें",
      remove: "हटाएं",
      orderSuccess: "ऑर्डर सफलतापूर्वक सबमिट किया गया!"
    },
    auth: {
      loginTitle: "स्वागत है",
      registerTitle: "खाता बनाएं",
      name: "पूरा नाम",
      email: "ईमेल पता",
      password: "पासवर्ड",
      role: "मैं एक...",
      farmer: "किसान (विक्रेता)",
      buyer: "खरीदार / उपभोक्ता",
      loginBtn: "साइन इन करें",
      registerBtn: "साइन अप करें",
      noAccount: "खाता नहीं है?",
      haveAccount: "पहले से ही एक खाता है?"
    }
  },
  mr: {
    nav: {
      marketplace: "बाजारपेठ (मार्केट)",
      aiDetection: "एआय रोग ओळख",
      dashboard: "डॅशबोर्ड",
      searchPlaceholder: "उत्पादने शोधा...",
      login: "लॉगिन",
      register: "नोंदणी"
    },
    home: {
      title: "शेतकऱ्यांसाठी स्मार्ट कृषी",
      subtitle: "एआय-आधारित रोग शोध, रिअल-टाइम बाजार ट्रेंड आणि थेट बाजारपेठेसह आपल्या शेतीला सक्षम बनवा.",
      getStarted: "सुरू करा",
      featureAiTitle: "एआय रोग निदान",
      featureAiDesc: "तुमच्या पिकांच्या पानांचे स्कॅन करा आणि स्मार्ट एआय शिफारसींसह त्वरित रोग ओळखा.",
      featureMarketTitle: "थेट बाजारपेठ",
      featureMarketDesc: "मध्यस्थांचा खर्च काढून टाकून, सेंद्रिय शेतमाल थेट खरेदी करा आणि विका.",
      featureDashboardTitle: "बाजार विश्लेषण",
      featureDashboardDesc: "उत्तम निर्णयांसाठी पिकांची मागणी, किंमतींचा इतिहास आणि स्थानिक बाजारपेठेची माहिती मिळवा."
    },
    ai: {
      title: "एआय पीक रोग शोध",
      subtitle: "त्वरित एआय विश्लेषणासाठी तुमच्या पिकाच्या पानाचा फोटो अपलोड करा.",
      clickToUpload: "अपलोड करण्यासाठी क्लिक करा",
      uploadLimits: "SVG, PNG, JPG किंवा GIF (कमाल १० MB)",
      analyzeBtn: "प्रतिमेचे विश्लेषण करा",
      analyzing: "एआय विश्लेषण करत आहे...",
      scanning: "आमचे एआय तुमच्या प्रतिमेचे स्कॅन करत आहे...",
      noAnalysis: "अजून विश्लेषण नाही",
      noAnalysisDesc: "परिणाम पाहण्यासाठी प्रतिमा अपलोड करा आणि विश्लेषणावर क्लिक करा.",
      complete: "विश्लेषण पूर्ण झाले",
      confidence: "आत्मविश्वास स्कोअर (कॉन्फिडन्स)",
      detected: "आढळलेला रोग",
      action: "शिफारस केलेली कृती (उपचार):",
      scanAnother: "दुसरी प्रतिमा स्कॅन करा",
      failed: "एआय शोध सेवेपर्यंत पोहोचू शकलो नाही."
    },
    market: {
      title: "पीक बाजारपेठ",
      all: "सर्व",
      vegetables: "भाज्या",
      fruits: "फळे",
      grains: "धान्य",
      other: "इतर",
      price: "किंमत",
      quantity: "उपलब्ध प्रमाण",
      kg: "किग्रॅ",
      addToCart: "कार्टमध्ये जोडा",
      outOfStock: "स्टॉकमध्ये नाही",
      addNewProduct: "नवीन उत्पादन जोडा",
      productName: "उत्पादनाचे नाव",
      pricePerKg: "प्रति किग्रॅ किंमत (₹)",
      quantityKg: "प्रमाण (किग्रॅ)",
      category: "वर्ग / श्रेणी",
      image: "उत्पादनाची प्रतिमा",
      submit: "उत्पादन सबमिट करा",
      cancel: "रद्द करा",
      successAdded: "उत्पादन यशस्वीरित्या जोडले गेले!"
    },
    dashboard: {
      title: "विश्लेषण डॅशबोर्ड",
      subtitle: "तुम्हाला नफा वाढविण्यात मदत करण्यासाठी स्थानिक माहिती आणि किंमतींचे ट्रेंड.",
      priceTrends: "पीक किंमत ट्रेंड",
      demandForecast: "बाजार मागणीचा अंदाज",
      insightsTitle: "एआय बाजार विश्लेषण",
      crop: "पीक",
      priceHistory: "किंमतींचा इतिहास",
      location: "स्थान",
      demandLevel: "मागणीची पातळी",
      high: "उच्च",
      medium: "मध्यम",
      low: "कमी",
      myProducts: "माझी उत्पादने",
      analytics: "विश्लेषण"
    },
    cart: {
      title: "तुमची कार्ट",
      empty: "तुमची कार्ट रिकामी आहे",
      emptyDesc: "नवीन उत्पादने जोडण्यासाठी बाजारपेठ एक्सप्लोर करा.",
      total: "एकूण",
      checkout: "चेकआउटकडे जा",
      remove: "काढून टाका",
      orderSuccess: "ऑर्डर यशस्वीरित्या सबमिट केली गेली!"
    },
    auth: {
      loginTitle: "स्वागत आहे",
      registerTitle: "खाते तयार करा",
      name: "पूर्ण नाव",
      email: "ईमेल पत्ता",
      password: "पासवर्ड",
      role: "मी एक...",
      farmer: "शेतकरी (विक्रेता)",
      buyer: "खरेदीदार / ग्राहक",
      loginBtn: "साइन इन करा",
      registerBtn: "नोंदणी करा",
      noAccount: "खाते नाही का?",
      haveAccount: "आधीच खाते आहे का?"
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', lang);
  }, [lang]);

  const t = (path) => {
    const keys = path.split('.');
    let value = translations[lang];
    for (const key of keys) {
      if (value && value[key] !== undefined) {
        value = value[key];
      } else {
        // Fallback to English if not found
        let fallback = translations.en;
        for (const fbKey of keys) {
          fallback = fallback ? fallback[fbKey] : null;
        }
        return fallback || path;
      }
    }
    return value;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
