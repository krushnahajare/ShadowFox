import { motion } from 'framer-motion';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 overflow-hidden shadow-sm";
  
  const variants = {
    primary: "bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-500 hover:to-emerald-600 focus:ring-emerald-500 shadow-md hover:shadow-lg border border-transparent",
    secondary: "bg-white text-gray-800 border border-gray-200 hover:bg-gray-50 focus:ring-emerald-500 shadow-sm hover:shadow",
    danger: "bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-500 hover:to-red-600 focus:ring-red-500 shadow-md border border-transparent",
    ghost: "bg-transparent text-gray-600 hover:text-emerald-700 hover:bg-emerald-50/80 border border-transparent shadow-none"
  };

  return (
    <motion.button 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={`${baseStyles} ${variants[variant]} relative group ${className}`}
      {...props}
    >
      {/* Optional subtle shine effect on hover for primary button */}
      {variant === 'primary' && (
        <span className="absolute inset-0 w-full h-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl"></span>
      )}
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </motion.button>
  );
};
