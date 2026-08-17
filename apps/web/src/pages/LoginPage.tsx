import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  Mail, 
  KeyRound, 
  Eye, 
  EyeOff, 
  Sun, 
  Moon, 
  ChevronRight,
  Activity,
  ShieldCheck
} from 'lucide-react';

function navigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function LoginPage() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('admin@academia.local');
  const [password, setPassword] = useState('dev-only-change-me');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const fadeUp: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 400, damping: 30 }
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate("/dashboard");
    }, 2000);
  };

  return (
    <div className={`${isDarkMode ? 'dark' : ''} selection:bg-zinc-800 selection:text-white dark:selection:bg-white dark:selection:text-black`}>
      <div className="flex min-h-screen w-full bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50 transition-colors duration-500 font-sans">
        
        {/* ================= LEFT PANEL: AUTH FORM ================= */}
        <div className="flex w-full lg:w-[45%] xl:w-[40%] flex-col justify-between px-8 sm:px-16 py-12 relative z-10 border-r border-transparent dark:border-white/[0.05]">
          
          {/* Top Bar: Logo & Theme Toggle */}
          <div className="flex justify-between items-center w-full">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-black dark:bg-white flex items-center justify-center">
                <Activity className="w-5 h-5 text-white dark:text-black" />
              </div>
              <span className="font-bold text-lg tracking-tight">Ai-FitManager</span>
            </div>
            
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-900 transition-colors"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isDarkMode ? 'dark' : 'light'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="w-full max-w-sm mx-auto my-auto py-12"
          >
            <motion.div variants={fadeUp} className="mb-10">
              <h1 className="text-3xl font-bold tracking-tight mb-3">Bem-vindo de volta.</h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                Acesse o painel de controle e gerencie sua academia com máxima eficiência e mínimo esforço.
              </p>
            </motion.div>

            <form onSubmit={handleLogin} className="space-y-5">
              
              <motion.div variants={fadeUp} className="space-y-2">
                <label className="text-[13px] font-medium text-zinc-700 dark:text-zinc-300">
                  Email profissional
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="oss@academia.com.br"
                    className="w-full bg-white dark:bg-zinc-900/50 border border-zinc-300 dark:border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-black dark:focus:border-white/30 focus:ring-1 focus:ring-black dark:focus:ring-white/30 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                  />
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[13px] font-medium text-zinc-700 dark:text-zinc-300">
                    Senha de acesso
                  </label>
                  <a href="#" className="text-[13px] text-zinc-500 hover:text-black dark:hover:text-white transition-colors">
                    Esqueceu a senha?
                  </a>
                </div>
                <div className="relative">
                  <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-white dark:bg-zinc-900/50 border border-zinc-300 dark:border-white/10 rounded-lg pl-10 pr-10 py-3 text-sm focus:outline-none focus:border-black dark:focus:border-white/30 focus:ring-1 focus:ring-black dark:focus:ring-white/30 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 bg-transparent border-0"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="flex items-center gap-2 pt-1 pb-4">
                <button
                  type="button"
                  onClick={() => setRememberMe(!rememberMe)}
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-colors p-0 ${
                    rememberMe 
                      ? 'bg-black border-black dark:bg-white dark:border-white' 
                      : 'bg-transparent border-zinc-300 dark:border-zinc-700'
                  }`}
                >
                  {rememberMe && <ShieldCheck className="w-3 h-3 text-white dark:text-black" />}
                </button>
                <span className="text-[13px] text-zinc-600 dark:text-zinc-400 cursor-pointer select-none" onClick={() => setRememberMe(!rememberMe)}>
                  Lembrar meu dispositivo
                </span>
              </motion.div>

              <motion.div variants={fadeUp}>
                <button
                  disabled={isSubmitting}
                  className="group relative w-full flex items-center justify-center h-11 bg-black dark:bg-white text-white dark:text-black rounded-lg font-medium text-sm overflow-hidden disabled:opacity-70 transition-all hover:shadow-[0_0_20px_-5px_rgba(0,0,0,0.5)] dark:hover:shadow-[0_0_20px_-5px_rgba(255,255,255,0.5)] border-0"
                >
                  {/* Subtle sweep animation on hover */}
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 dark:via-black/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  
                  <AnimatePresence mode="wait">
                    {isSubmitting ? (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-4 h-4 border-2 border-white/30 dark:border-black/30 border-t-white dark:border-t-black rounded-full animate-spin" />
                        <span>Autenticando...</span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="default"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        Entrar no Sistema <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            </form>
          </motion.div>

          <div className="text-center text-xs text-zinc-500 dark:text-zinc-600">
            &copy; {new Date().getFullYear()} Ai-FitManager. All rights reserved.
          </div>
        </div>

        {/* ================= RIGHT PANEL: DYNAMIC BJJ ESSENCE ================= */}
        <div className="hidden lg:flex flex-1 relative bg-zinc-200/50 dark:bg-[#0a0a0a] overflow-hidden items-center justify-center">
          
          {/* Discipline Grid (Fundo) */}
          <div 
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
            style={{
              backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />

          {/* Ambient Glows (O Fluxo) */}
          <motion.div 
            animate={{ 
              x: [-50, 50, -50],
              y: [-20, 30, -20],
              scale: [1, 1.2, 1] 
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-zinc-300 dark:bg-zinc-800/40 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-60"
          />
          <motion.div 
            animate={{ 
              x: [50, -50, 50],
              y: [30, -20, 30],
              scale: [1.2, 1, 1.2] 
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] bg-zinc-400 dark:bg-zinc-900/60 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-60"
          />

          {/* Central Hero Object: The BJJ Triangle (Glassmorphism) */}
          <div className="relative z-10 flex flex-col items-center">
            
            <motion.div 
              initial={{ y: 0 }}
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              {/* Outer Glow of the Triangle */}
              <div className="absolute inset-0 bg-black dark:bg-white blur-3xl opacity-5 dark:opacity-10 rounded-full" />
              
              {/* The Triangle Component */}
              <div className="relative w-72 h-72 backdrop-blur-md bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden transform rotate-45 group">
                
                {/* Inner highlight reflecting light */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent transform -rotate-45" />

                <div className="transform -rotate-45 flex flex-col items-center">
                   {/* Black Belt / Red Bar Detail */}
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: 80 }}
                     transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                     className="h-2.5 bg-black dark:bg-white mb-6 flex overflow-hidden shadow-sm"
                   >
                     <div className="w-4 h-full bg-red-600 flex-shrink-0" />
                   </motion.div>
                   
                   <div className="space-y-1 text-center">
                     <span className="block text-3xl font-black tracking-tighter text-zinc-900 dark:text-white">
                       BJJ
                     </span>
                     <span className="block text-[10px] font-bold tracking-[0.3em] text-zinc-500 dark:text-zinc-400 uppercase">
                       Management
                     </span>
                   </div>
                </div>
              </div>
            </motion.div>

            {/* Philosophy Text */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-20 text-center"
            >
              <p className="text-lg font-medium text-zinc-800 dark:text-zinc-200">
                "Mínimo esforço, máxima eficiência."
              </p>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500 max-w-sm mx-auto">
                A tecnologia como sua principal alavanca para o crescimento da sua equipe.
              </p>
            </motion.div>

          </div>
        </div>

      </div>
      
      {/* Global styles for specific animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}} />
    </div>
  );
}
