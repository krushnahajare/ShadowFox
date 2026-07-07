import { motion } from 'framer-motion';

export const Card = ({ children, className = '', animate = false, ...props }) => {
  const Component = animate ? motion.div : 'div';
  
  return (
    <Component 
      className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export const CardHeader = ({ title, subtitle, className = '' }) => (
  <div className={`px-6 py-5 sm:px-6 ${className}`}>
    <h3 className="text-xl leading-6 font-bold text-gray-900 tracking-tight">{title}</h3>
    {subtitle && <p className="mt-2 max-w-2xl text-sm text-gray-500">{subtitle}</p>}
  </div>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`px-6 py-5 sm:p-6 ${className}`}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`px-6 py-4 sm:px-6 bg-gray-50/50 border-t border-gray-100 ${className}`}>
    {children}
  </div>
);
