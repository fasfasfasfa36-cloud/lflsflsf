import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Search, 
  PlusCircle, 
  Heart, 
  User, 
  ArrowLeft, 
  Settings, 
  LogOut, 
  MapPin, 
  Eye, 
  MoreVertical, 
  MessageSquare, 
  Phone, 
  Share2, 
  Send,
  Grid,
  Flame,
  CheckCircle2,
  Crown,
  Zap,
  X,
  Camera,
  ChevronRight,
  Bell,
  Languages,
  Moon,
  HelpCircle,
  ShieldCheck,
  FileText,
  CreditCard,
  Wallet,
  QrCode,
  ArrowUpDown,
  Clock
} from 'lucide-react';
import { cn, Screen, MOCK_ADS, Ad, Chat, UserProfile, RegisteredUser, Review, UserRole } from './types';

// --- Components ---

const Toast = ({ message, onClose }: { message: string; onClose: () => void }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] bg-primary text-black px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2"
    >
      <CheckCircle2 className="w-5 h-5" />
      {message}
    </motion.div>
  );
};

const BottomNav = ({ current, setScreen }: { current: Screen; setScreen: (s: Screen) => void }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Главная' },
    { id: 'favorites', icon: Heart, label: 'Избранное' },
    { id: 'add_ad', icon: PlusCircle, label: 'Подать', isCenter: true },
    { id: 'chats', icon: MessageSquare, label: 'Чаты' },
    { id: 'profile', icon: User, label: 'Профиль' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-2xl border-t border-primary/10 px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3 flex justify-around items-center safe-area-bottom shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      {navItems.map((item) => {
        if (item.isCenter) {
          return (
            <button
              key={item.id}
              onClick={() => setScreen(item.id as Screen)}
              className="relative -top-8 flex flex-col items-center group active:scale-90 transition-transform duration-200"
            >
              <div className="bg-primary p-4 rounded-full shadow-[0_0_25px_rgba(16,183,127,0.6)] group-hover:rotate-90 transition-all duration-500 border-4 border-black">
                <item.icon className="w-7 h-7 text-black" />
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest text-primary mt-1.5 drop-shadow-sm">
                {item.label}
              </span>
            </button>
          );
        }

        const isActive = current === item.id || (item.id === 'profile' && ['settings', 'my_ads', 'premium'].includes(current));

        return (
          <button
            key={item.id}
            onClick={() => setScreen(item.id as Screen)}
            className={cn(
              "flex flex-col items-center gap-1.5 transition-all duration-300 relative py-2 px-3 active:scale-90",
              isActive ? "text-primary" : "text-slate-500"
            )}
          >
            {isActive && (
              <motion.div 
                layoutId="nav-active"
                className="absolute -top-1 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_12px_rgba(16,183,127,1)]"
              />
            )}
            <item.icon className={cn("w-6 h-6 transition-transform", isActive && "fill-current scale-110")} />
            <span className={cn("text-[9px] font-black uppercase tracking-tighter transition-colors", isActive ? "text-primary" : "text-slate-600")}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

const Header = ({ title, onBack, rightElement }: { title: string; onBack?: () => void; rightElement?: React.ReactNode }) => (
  <header className="sticky top-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/5 px-4 py-3 sm:py-4 flex items-center justify-between safe-area-top">
    <div className="flex items-center gap-2 sm:gap-3 flex-1">
      {onBack && (
        <button onClick={onBack} className="p-2.5 rounded-xl bg-white/5 text-primary active:scale-90 transition-transform">
          <ArrowLeft className="w-5 h-5" />
        </button>
      )}
      <h1 className="text-lg sm:text-xl font-black uppercase tracking-tight text-slate-100 truncate max-w-[200px] sm:max-w-none">{title}</h1>
    </div>
    {rightElement}
  </header>
);

const CyberBackground = () => (
  <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
    <div className="absolute inset-0 cyber-grid opacity-20" />
    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
    <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
    <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[30%] bg-blue-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
    <div className="scan-line" />
  </div>
);

const MarketPulse = () => {
  const [count, setCount] = useState(1240);
  
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      <span className="text-[9px] font-bold uppercase tracking-tighter text-slate-400">
        <span className="text-primary">{count}</span> активных пользователей
      </span>
    </div>
  );
};

const AdCard = ({ ad, onClick }: { ad: Ad; onClick: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className="glass-card rounded-2xl p-3 flex gap-4 items-center cursor-pointer transition-all duration-300 group"
  >
    <div className="relative shrink-0 overflow-hidden rounded-xl">
      <img src={ad.image} alt={ad.title} className="w-24 h-24 object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
      {ad.isUrgent && (
        <div className="absolute top-1 left-1 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm flex items-center gap-0.5 shadow-lg animate-pulse">
          <Flame className="w-2 h-2" /> СРОЧНО
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex justify-between items-start">
        <h4 className="font-bold truncate text-sm uppercase tracking-tight text-slate-100 group-hover:text-primary transition-colors">{ad.title}</h4>
        {ad.isTop && (
          <span className="bg-primary text-black text-[8px] font-bold px-1.5 py-0.5 rounded-sm shadow-sm">TOP</span>
        )}
      </div>
      <p className="text-xl font-bold text-primary mt-1 neon-glow">{ad.price.toLocaleString()} ₽</p>
      <div className="flex flex-col gap-1 mt-2">
        <div className="flex items-center gap-1 text-slate-500 text-[10px]">
          <MapPin className="w-3 h-3 text-primary/60" /> {ad.location}
        </div>
        <div className="flex items-center gap-3 text-slate-500 text-[10px]">
          <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {ad.views}</span>
          <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {ad.favorites}</span>
        </div>
      </div>
    </div>
    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-primary transition-colors" />
  </motion.div>
);

const CyberLoading = () => (
  <motion.div 
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
  >
    <CyberBackground />
    <div className="relative z-10 flex flex-col items-center">
      <div className="w-24 h-24 relative mb-8">
        <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full shadow-[0_0_20px_rgba(16,183,127,0.5)]"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Zap className="w-8 h-8 text-primary animate-pulse" />
        </div>
      </div>
      <h2 className="text-2xl font-black uppercase tracking-[0.3em] text-gradient glitch" data-text="TVER MARKET">TVER MARKET</h2>
      <div className="mt-4 flex gap-1">
        {[0, 1, 2].map(i => (
          <motion.div 
            key={i}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
            className="w-1.5 h-1.5 bg-primary rounded-full"
          />
        ))}
      </div>
      <p className="mt-8 text-[10px] font-black uppercase tracking-widest text-primary/40 animate-pulse">Инициализация нейросети...</p>
    </div>
    
    <div className="absolute bottom-10 left-10 right-10">
      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          className="h-full bg-primary shadow-[0_0_10px_rgba(16,183,127,0.8)]"
        />
      </div>
    </div>
  </motion.div>
);

const CyberHUD = () => (
  <div className="fixed top-4 right-4 z-[100] hidden sm:flex flex-col items-end gap-1 pointer-events-none opacity-60">
    <div className="flex items-center gap-2 px-2 py-1 bg-black/40 backdrop-blur-md border border-primary/20 rounded-md">
      <div className="w-1 h-1 rounded-full bg-primary animate-ping" />
      <span className="text-[8px] font-mono text-primary uppercase tracking-tighter">System: Online</span>
    </div>
    <div className="flex items-center gap-2 px-2 py-1 bg-black/40 backdrop-blur-md border border-blue-500/20 rounded-md">
      <span className="text-[8px] font-mono text-blue-400 uppercase tracking-tighter">Latency: 24ms</span>
    </div>
    <div className="flex items-center gap-2 px-2 py-1 bg-black/40 backdrop-blur-md border border-purple-500/20 rounded-md">
      <span className="text-[8px] font-mono text-purple-400 uppercase tracking-tighter">Enc: AES-256</span>
    </div>
  </div>
);

const CyberButton = ({ children, onClick, className, variant = 'primary' }: { children: React.ReactNode; onClick?: () => void; className?: string; variant?: 'primary' | 'secondary' | 'danger' }) => {
  const variants = {
    primary: 'bg-primary text-black hover:bg-primary/90 shadow-[0_0_15px_rgba(16,183,127,0.3)]',
    secondary: 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10',
    danger: 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20'
  };

  return (
    <button 
      onClick={onClick}
      className={cn(
        "cyber-button px-6 py-3 font-bold uppercase tracking-widest text-xs transition-all active:scale-95",
        variants[variant],
        className
      )}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};

// --- Screens ---

const HomeScreen = ({ setScreen, isPremium }: { setScreen: (s: Screen) => void; isPremium: boolean }) => {
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [selectedSubCategory, setSelectedSubCategory] = useState('Все');
  const [selectedLocation, setSelectedLocation] = useState('Все районы');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'urgent'>('all');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'price_asc' | 'price_desc'>('newest');

  const categories = ['Все', 'Электроника', 'Транспорт', 'Одежда', 'Недвижимость'];
  const locations = ['Все районы', 'Заволжский', 'Центральный', 'Московский', 'Пролетарский'];

  const filteredAds = MOCK_ADS.filter(ad => {
    const matchesCategory = selectedCategory === 'Все' || ad.category === selectedCategory;
    const matchesSubCategory = selectedSubCategory === 'Все' || ad.title.toLowerCase().includes(selectedSubCategory.toLowerCase());
    const matchesLocation = selectedLocation === 'Все районы' || ad.location === selectedLocation;
    const matchesSearch = ad.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'urgent' && ad.isUrgent);
    const matchesMinPrice = !minPrice || ad.price >= parseInt(minPrice);
    const matchesMaxPrice = !maxPrice || ad.price <= parseInt(maxPrice);
    return matchesCategory && matchesSubCategory && matchesLocation && matchesSearch && matchesFilter && matchesMinPrice && matchesMaxPrice;
  }).sort((a, b) => {
    if (sortBy === 'newest') return b.createdAt - a.createdAt;
    if (sortBy === 'oldest') return a.createdAt - b.createdAt;
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    return 0;
  });

  return (
    <div className="flex flex-col min-h-screen pb-32">
      <div className="px-6 pt-8 sm:pt-12 pb-6 sm:pb-8 text-center relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 -right-24 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-4xl sm:text-6xl font-black tracking-tighter text-gradient mb-2 drop-shadow-2xl">
            ТВЕРЬ МАРКЕТ
          </h1>
          <div className="flex flex-col items-center gap-2 sm:gap-3">
            <p className="text-slate-400 font-medium tracking-widest uppercase text-[8px] sm:text-[10px]">
              Будущее торговли в твоем городе
            </p>
            <MarketPulse />
          </div>
        </motion.div>
      </div>

      <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/5 px-4 sm:px-6 py-3 sm:py-4 space-y-3 sm:space-y-4 safe-area-top">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-primary transition-colors" />
          <input 
            className="w-full cyber-input rounded-xl py-3.5 sm:py-3 pl-12 pr-12 text-sm focus:ring-2 focus:ring-primary/50 transition-all font-medium"
            placeholder="Найти товары в Твери..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all active:scale-90",
              showFilters ? "bg-primary text-black shadow-[0_0_15px_rgba(16,183,127,0.4)]" : "text-slate-500 hover:text-primary"
            )}
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden space-y-4 pt-2"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase text-slate-500">Цена от (₽)</p>
                  <input 
                    type="number" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-sm"
                    placeholder="0"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase text-slate-500">Цена до (₽)</p>
                  <input 
                    type="number" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-sm"
                    placeholder="Любая"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase text-slate-500">Район города</p>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                  <select 
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm appearance-none focus:ring-2 focus:ring-primary/50"
                  >
                    {locations.map(loc => (
                      <option key={loc} value={loc} className="bg-background-dark text-slate-100">{loc}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button 
                  onClick={() => {
                    setMinPrice('');
                    setMaxPrice('');
                    setSelectedLocation('Все районы');
                    setSelectedCategory('Все');
                    setSelectedSubCategory('Все');
                  }}
                  className="text-[10px] font-bold uppercase text-primary hover:text-primary/80 transition-colors"
                >
                  Сбросить все фильтры
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between gap-4">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar flex-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedSubCategory('Все');
                }}
                className={cn(
                  "px-4 py-1.5 rounded-full text-[10px] font-bold whitespace-nowrap transition-all border",
                  selectedCategory === cat 
                    ? "bg-primary text-black border-primary" 
                    : "bg-white/5 text-slate-400 border-white/10"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          
          {(selectedLocation !== 'Все районы' || minPrice || maxPrice) && !showFilters && (
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-bold text-primary animate-in fade-in zoom-in duration-300">
              <Settings className="w-3 h-3" />
              Фильтры
            </div>
          )}
        </div>

        {(selectedCategory === 'Электроника' || selectedCategory === 'Транспорт') && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            <button 
              onClick={() => setSelectedSubCategory('Все')}
              className={cn(
                "px-3 py-1 rounded-lg text-[9px] font-bold whitespace-nowrap transition-colors border",
                selectedSubCategory === 'Все' ? "bg-primary/20 text-primary border-primary/30" : "bg-white/5 border-white/5 text-slate-500"
              )}
            >
              Все
            </button>
            {(selectedCategory === 'Электроника' ? ['iPhone', 'MacBook', 'Watch', 'Sony', 'Samsung'] : ['Lada', 'BMW', 'Вело']).map(sub => (
              <button 
                key={sub} 
                onClick={() => setSelectedSubCategory(sub)}
                className={cn(
                  "px-3 py-1 rounded-lg text-[9px] font-bold whitespace-nowrap transition-colors border",
                  selectedSubCategory === sub ? "bg-primary/20 text-primary border-primary/30" : "bg-white/5 border-white/5 text-slate-500"
                )}
              >
                {sub}
              </button>
            ))}
          </motion.div>
        )}

      </div>

      <div className="grid grid-cols-2 gap-4 px-6 mb-8">
        <button 
          onClick={() => setScreen('all_ads')}
          className="flex flex-col items-center justify-center p-6 rounded-2xl border transition-all active:scale-95 bg-gradient-to-br from-blue-600 to-blue-800 border-blue-400/20 shadow-lg shadow-blue-900/20"
        >
          <Grid className="w-8 h-8 mb-2 text-white" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">Объявления</span>
        </button>
        <button 
          onClick={() => setScreen('urgent_ads')}
          className="pulse-red flex flex-col items-center justify-center p-6 rounded-2xl border transition-all active:scale-95 bg-gradient-to-br from-red-500 to-rose-700 border-red-400/20 shadow-lg shadow-red-900/20"
        >
          <Flame className="w-8 h-8 mb-2 text-white" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">Срочно</span>
        </button>
      </div>

      {!isPremium && (
        <div className="px-6 mb-8">
          <div 
            onClick={() => setScreen('premium')}
            className="bg-gradient-to-r from-yellow-600/20 to-yellow-900/20 border border-yellow-500/30 rounded-2xl p-4 flex items-center justify-between cursor-pointer active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-3">
              <Crown className="w-6 h-6 text-yellow-500" />
              <div>
                <h4 className="font-bold text-yellow-500 text-sm">Хотите продать быстрее?</h4>
                <p className="text-[10px] text-yellow-500/70 uppercase tracking-widest font-bold">Попробуйте Premium</p>
              </div>
            </div>
            <Zap className="w-4 h-4 text-yellow-500 animate-pulse" />
          </div>
        </div>
      )}

      <div className="px-6 space-y-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Рекомендации</h3>
            <span className="text-xs text-slate-500">{filteredAds.length} товаров</span>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {[
              { id: 'newest', label: 'Сначала новые', icon: Clock },
              { id: 'oldest', label: 'Сначала старые', icon: Clock },
              { id: 'price_asc', label: 'Дешевле', icon: ArrowUpDown },
              { id: 'price_desc', label: 'Дороже', icon: ArrowUpDown },
            ].map((sort) => (
              <button
                key={sort.id}
                onClick={() => setSortBy(sort.id as any)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border whitespace-nowrap",
                  sortBy === sort.id 
                    ? "bg-primary/20 text-primary border-primary/40 shadow-[0_0_15px_rgba(16,183,127,0.1)]" 
                    : "bg-white/5 text-slate-500 border-white/5 hover:border-white/10"
                )}
              >
                <sort.icon className="w-3 h-3" />
                {sort.label}
              </button>
            ))}
          </div>
        </div>
        
        {filteredAds.length > 0 ? (
          <div className="space-y-4">
            {filteredAds.map((ad) => (
              <AdCard key={ad.id} ad={ad} onClick={() => setScreen('ad_details')} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <Search className="w-12 h-12 text-slate-700 mx-auto mb-4" />
            <p className="text-slate-500">Ничего не найдено</p>
            <button 
              onClick={() => { setSelectedCategory('Все'); setSelectedLocation('Все районы'); setSearchQuery(''); }}
              className="text-primary text-sm font-bold mt-2"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const AdminPanelScreen = ({ 
  setScreen, 
  chats, 
  setChats, 
  showToast 
}: { 
  setScreen: (s: Screen) => void; 
  chats: Chat[]; 
  setChats: React.Dispatch<React.SetStateAction<Chat[]>>;
  showToast: (m: string) => void;
}) => {
  const [activeTab, setActiveTab] = useState<'support' | 'users'>('support');
  
  // Mock users for role management
  const [users, setUsers] = useState([
    { id: '1', name: 'Александр', username: 'alex_tver', role: 'admin', avatar: 'https://picsum.photos/seed/user1/100/100' },
    { id: '2', name: 'Мария', username: 'masha_market', role: 'user', avatar: 'https://picsum.photos/seed/user2/100/100' },
    { id: '3', name: 'Дмитрий', username: 'dimon_777', role: 'support', avatar: 'https://picsum.photos/seed/user3/100/100' },
    { id: '4', name: 'Елена', username: 'elena_style', role: 'user', avatar: 'https://picsum.photos/seed/user4/100/100' },
  ]);

  const supportChats = chats.filter(c => c.id === 999);

  const handleRoleChange = (userId: string, newRole: UserRole) => {
    setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
    showToast(`Роль пользователя обновлена на ${newRole}`);
  };

  return (
    <div className="flex flex-col min-h-screen pb-32">
      <Header title="Админ-панель" onBack={() => setScreen('profile')} />
      
      <div className="flex p-4 gap-2">
        <button 
          onClick={() => setActiveTab('support')}
          className={cn(
            "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border",
            activeTab === 'support' ? "bg-primary text-black border-primary shadow-lg shadow-primary/20" : "bg-white/5 text-slate-500 border-white/5"
          )}
        >
          Поддержка
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          className={cn(
            "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border",
            activeTab === 'users' ? "bg-primary text-black border-primary shadow-lg shadow-primary/20" : "bg-white/5 text-slate-500 border-white/5"
          )}
        >
          Пользователи
        </button>
      </div>

      <div className="px-4 space-y-4">
        {activeTab === 'support' ? (
          <div className="space-y-3">
            <h3 className="text-[10px] font-black uppercase text-primary tracking-widest mb-4 px-2">Активные тикеты</h3>
            {supportChats.map(chat => (
              <div 
                key={chat.id} 
                onClick={() => {
                  setScreen('chats');
                }}
                className="glass-card p-4 rounded-2xl flex items-center justify-between group cursor-pointer border-white/5 hover:border-primary/30 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                    <HelpCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-100 uppercase tracking-tight">{chat.name}</h4>
                    <p className="text-xs text-slate-500 truncate max-w-[180px]">{chat.text}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-[9px] font-bold text-slate-600 uppercase">{chat.time}</span>
                  {chat.unread > 0 && (
                    <span className="bg-primary text-black text-[9px] font-black px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(16,183,127,0.4)]">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            <h3 className="text-[10px] font-black uppercase text-primary tracking-widest mb-4 px-2">Управление ролями</h3>
            {users.map(user => (
              <div key={user.id} className="glass-card p-5 rounded-3xl space-y-5 border-white/5">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={user.avatar} alt={user.name} className="w-14 h-14 rounded-2xl border border-white/10 object-cover" />
                    <div className={cn(
                      "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background-dark",
                      user.role === 'admin' ? "bg-red-500" : user.role === 'support' ? "bg-blue-500" : "bg-slate-500"
                    )} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-slate-100 uppercase tracking-tight">{user.name}</h4>
                    <p className="text-[10px] text-primary font-bold uppercase tracking-widest">@{user.username}</p>
                  </div>
                  <div className={cn(
                    "px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest border",
                    user.role === 'admin' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                    user.role === 'support' ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                    "bg-slate-500/10 text-slate-400 border-slate-500/20"
                  )}>
                    {user.role}
                  </div>
                </div>
                <div className="flex gap-2">
                  {(['user', 'support', 'admin'] as UserRole[]).map(role => (
                    <button
                      key={role}
                      onClick={() => handleRoleChange(user.id, role)}
                      disabled={user.role === role}
                      className={cn(
                        "flex-1 py-2 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all border",
                        user.role === role 
                          ? "bg-white/5 text-slate-600 border-white/5 cursor-not-allowed" 
                          : "bg-white/5 text-slate-400 border-white/10 hover:bg-primary/10 hover:text-primary hover:border-primary/20"
                      )}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const ProfileScreen = ({ 
  setScreen, 
  isPremium, 
  userProfile,
  onLogout
}: { 
  setScreen: (s: Screen) => void; 
  isPremium: boolean;
  userProfile: UserProfile;
  onLogout: () => void;
}) => (
  <div className="flex flex-col min-h-screen pb-32">
    <Header 
      title="Профиль" 
      onBack={() => setScreen('home')}
      rightElement={
        <button onClick={() => setScreen('settings')} className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      }
    />
    
    <div className="p-6 flex flex-col items-center gap-6">
      <div className="relative group">
        <div className={cn(
          "absolute inset-0 blur-3xl opacity-30 transition-all duration-500 group-hover:opacity-50",
          isPremium ? "bg-yellow-500" : "bg-primary"
        )} />
        <div className={cn(
          "relative w-32 h-32 rounded-full border-4 overflow-hidden transition-all duration-500 group-hover:scale-105",
          isPremium ? "border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.4)]" : "border-primary/40 shadow-[0_0_30px_rgba(16,183,127,0.3)]"
        )}>
          <img src={userProfile.avatar} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-2">
            <Camera className="w-5 h-5 text-white" />
          </div>
        </div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className={cn(
            "absolute bottom-1 right-1 rounded-full p-2 border-4 border-background-dark transition-colors shadow-lg",
            isPremium ? "bg-yellow-500" : "bg-primary"
          )}
        >
          {isPremium ? <Crown className="w-4 h-4 text-black" /> : <CheckCircle2 className="w-4 h-4 text-black" />}
        </motion.div>
      </div>

      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-1">
          <h2 className="text-3xl font-black tracking-tighter text-gradient glitch">{userProfile.name}</h2>
          {isPremium && (
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 shadow-lg shadow-yellow-900/20">
              <Crown className="w-3 h-3" /> PREMIUM
            </div>
          )}
        </div>
        <p className="text-primary/70 font-bold uppercase tracking-widest text-[10px]">@{userProfile.username}</p>
        <div className="flex items-center justify-center gap-1 mt-2 text-slate-500">
          <MapPin className="w-3 h-3 text-primary/60" />
          <span className="text-xs font-medium">{userProfile.location}</span>
        </div>
      </div>

      {!isPremium && (
        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setScreen('premium')}
          className="w-full max-w-md bg-gradient-to-br from-yellow-600/10 via-yellow-900/5 to-transparent border border-yellow-500/20 rounded-3xl p-5 flex items-center justify-between cursor-pointer relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="bg-yellow-500/20 p-3 rounded-2xl border border-yellow-500/30">
              <Crown className="w-6 h-6 text-yellow-500" />
            </div>
            <div>
              <h4 className="font-black text-yellow-500 uppercase tracking-tight">Tver Market Premium</h4>
              <p className="text-[9px] text-yellow-500/60 uppercase tracking-widest font-black">Доминируй на рынке</p>
            </div>
          </div>
          <Zap className="w-5 h-5 text-yellow-500/50 animate-pulse" />
        </motion.div>
      )}

      <div className="flex flex-col gap-3 w-full max-w-md">
        {userProfile.role === 'admin' && (
          <CyberButton onClick={() => setScreen('admin_panel')} className="w-full border-red-500/30 text-red-500 hover:bg-red-500/10">
            <ShieldCheck className="w-4 h-4" /> Админ-панель
          </CyberButton>
        )}
        <CyberButton onClick={() => setScreen('settings')} className="w-full">
          <PlusCircle className="w-4 h-4" /> Редактировать профиль
        </CyberButton>
        <CyberButton onClick={onLogout} variant="danger" className="w-full">
          <LogOut className="w-4 h-4" /> Выйти из системы
        </CyberButton>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-3 px-6">
      {[
        { label: 'Просмотры', value: userProfile.stats?.views ?? 0, icon: Eye, color: 'text-primary' },
        { label: 'В избранном', value: userProfile.stats?.favorites ?? 0, icon: Heart, color: 'text-red-500' },
        { label: 'Активные', value: userProfile.stats?.activeAds ?? 0, icon: Grid, color: 'text-blue-500' },
      ].map((stat) => (
        <motion.div 
          key={stat.label} 
          whileHover={{ y: -5 }}
          className="glass-card rounded-2xl p-4 flex flex-col gap-1 border-white/5 hover:border-primary/20 transition-all"
        >
          <stat.icon className={cn("w-5 h-5 mb-1", stat.color)} />
          <span className="text-[9px] uppercase tracking-tighter text-slate-500 font-black">{stat.label}</span>
          <span className="text-xl font-black tracking-tighter">{stat.value}</span>
        </motion.div>
      ))}
    </div>

    <div className="flex flex-col gap-3 px-6 mt-8">
      <button 
        onClick={() => setScreen('referral')}
        className="w-full p-4 bg-gradient-to-r from-purple-600/10 to-blue-600/10 border border-white/5 rounded-2xl flex items-center justify-between group active:scale-95 transition-transform"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
            <Crown className="w-5 h-5 text-purple-500" />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-sm">Реферальная программа</h4>
            <p className="text-[10px] text-slate-500">Приглашай друзей — получай Premium</p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-primary transition-colors" />
      </button>

      <button 
        onClick={() => setScreen('support')}
        className="w-full p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between group active:scale-95 transition-transform"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-sm">Техподдержка</h4>
            <p className="text-[10px] text-slate-500">Поможем с любым вопросом</p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-primary transition-colors" />
      </button>
    </div>

    <div className="px-6 mt-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">Мои объявления</h3>
        <button onClick={() => setScreen('my_ads')} className="text-primary text-sm font-semibold">Все</button>
      </div>
      <div className="space-y-3">
        {MOCK_ADS.map((ad) => (
          <div key={ad.id} onClick={() => setScreen('ad_details')} className="bg-primary/5 border border-primary/5 rounded-2xl p-3 flex gap-4 items-center cursor-pointer">
            <img src={ad.image} alt={ad.title} className="w-20 h-20 rounded-xl object-cover" />
            <div className="flex-1 min-w-0">
              <h4 className="font-bold truncate">{ad.title}</h4>
              <p className="text-primary font-bold mt-1">{ad.price.toLocaleString()} ₽</p>
              <div className="flex items-center gap-3 mt-1 text-slate-500 text-xs">
                <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {ad.views}</span>
                <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {ad.favorites}</span>
              </div>
            </div>
            <button className="p-2 text-slate-500"><MoreVertical className="w-5 h-5" /></button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const AdDetailsScreen = ({ 
  setScreen, 
  showToast, 
  startChat,
  favorites,
  toggleFavorite
}: { 
  setScreen: (s: Screen) => void; 
  showToast: (m: string) => void; 
  startChat: (name: string, item: string) => void;
  favorites: Ad[];
  toggleFavorite: (ad: Ad) => void;
}) => {
  const [message, setMessage] = useState('');
  const currentAd = MOCK_ADS[0]; 
  const isFavorite = favorites.some(f => f.id === currentAd.id);
  const [comments, setComments] = useState([
    { id: 1, user: 'Дмитрий', text: 'Торг уместен? Рассматриваете обмен на Samsung?', time: 'Сегодня, 14:20', isSeller: false },
    { id: 2, user: 'Продавец (Александр)', text: 'Обмен не интересен, только продажа. Торг символический при осмотре.', time: 'Сегодня, 14:45', isSeller: true },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;
    const newComment = {
      id: Date.now(),
      user: 'Вы',
      text: message,
      time: 'Только что',
      isSeller: false
    };
    setComments([...comments, newComment]);
    setMessage('');
    showToast('Вопрос отправлен продавцу');
  };

  return (
    <div className="flex flex-col min-h-screen pb-32 relative">
      <Header 
        title="Объявление" 
        onBack={() => setScreen('home')}
        rightElement={
          <button 
            onClick={() => toggleFavorite(currentAd)} 
            className={cn("p-2 transition-all duration-300", isFavorite ? "text-red-500 scale-125" : "text-slate-500")}
          >
            <Heart className={cn("w-6 h-6", isFavorite && "fill-current")} />
          </button>
        }
      />
      
      <div className="relative aspect-square w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8 }}
          src="https://picsum.photos/seed/iphone-detail/800/800" 
          alt="Product" 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <div className="pulse-red bg-red-600 text-white text-[10px] font-black px-4 py-2 rounded-full flex items-center gap-2 uppercase tracking-widest shadow-2xl">
            <Zap className="w-3 h-3" /> СРОЧНО СЕГОДНЯ
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
          {[0, 1, 2].map(i => (
            <div key={i} className={cn("w-1.5 h-1.5 rounded-full transition-all duration-300", i === 0 ? "bg-primary w-4" : "bg-white/20")} />
          ))}
        </div>
      </div>

      <div className="px-6 py-8 space-y-8 relative z-10 -mt-6">
        <div className="glass-card p-6 rounded-[2rem] border-primary/10">
          <p className="text-primary text-5xl font-black leading-none mb-3 neon-glow tracking-tighter">45 000 ₽</p>
          <h1 className="text-2xl font-black tracking-tight uppercase text-slate-100">iPhone 14 Pro 256GB Space Black</h1>
          <div className="flex items-center gap-2 mt-4">
            <span className="px-2 py-1 bg-white/5 rounded text-[9px] font-bold text-slate-400 uppercase tracking-widest border border-white/5">Электроника</span>
            <span className="px-2 py-1 bg-white/5 rounded text-[9px] font-bold text-slate-400 uppercase tracking-widest border border-white/5">Б/У</span>
          </div>
        </div>

        <div className="flex items-center gap-4 p-5 glass-card rounded-2xl border-white/5">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
            <MapPin className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-black uppercase tracking-tight text-slate-200">Центральный район</p>
            <p className="text-xs text-slate-500 font-medium">Тверь, бульвар Радищева, 12</p>
          </div>
          <div className="w-14 h-14 rounded-xl overflow-hidden border border-white/10 opacity-80 hover:opacity-100 transition-opacity cursor-pointer">
            <img src="https://picsum.photos/seed/map/100/100" alt="Map" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>

        <div className="p-6 glass-card rounded-[2rem] border-white/5 mb-24">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative cursor-pointer group" onClick={() => setScreen('seller_profile')}>
              <img src="https://picsum.photos/seed/seller/100/100" alt="Seller" className="w-16 h-16 rounded-full border-2 border-primary/30 transition-transform group-hover:scale-105" referrerPolicy="no-referrer" />
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-primary rounded-full border-4 border-background-dark" />
            </div>
            <div className="flex-1 cursor-pointer" onClick={() => setScreen('seller_profile')}>
              <h3 className="font-black text-xl tracking-tight text-slate-100">Александр Г.</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">На Market с 2021 года • 14 объявлений</p>
              <div className="flex items-center gap-1 mt-1">
                {[1, 2, 3, 4, 5].map(s => <Crown key={s} className="w-3 h-3 text-yellow-500 fill-current" />)}
                <span className="text-[10px] font-bold text-yellow-500 ml-1">5.0</span>
              </div>
            </div>
          </div>
          <div className="hidden sm:flex gap-3">
            <CyberButton 
              onClick={() => startChat('Александр Г.', 'iPhone 14 Pro 256GB')}
              className="flex-1"
            >
              <MessageSquare className="w-4 h-4" /> Написать
            </CyberButton>
            <CyberButton 
              onClick={() => showToast('Вызов: +7 (900) 123-XX-XX')}
              variant="secondary"
              className="flex-1"
            >
              <Phone className="w-4 h-4" /> Позвонить
            </CyberButton>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-2xl border-t border-white/5 z-50 sm:hidden pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <div className="flex gap-3 max-w-md mx-auto">
            <CyberButton 
              onClick={() => startChat('Александр Г.', 'iPhone 14 Pro 256GB')}
              className="flex-1 py-4"
            >
              <MessageSquare className="w-4 h-4" /> Написать
            </CyberButton>
            <CyberButton 
              onClick={() => showToast('Вызов: +7 (900) 123-XX-XX')}
              variant="secondary"
              className="flex-1 py-4"
            >
              <Phone className="w-4 h-4" /> Позвонить
            </CyberButton>
          </div>
        </div>

        <CyberButton 
          onClick={() => {
            if (navigator.share) {
              navigator.share({ title: 'iPhone 14 Pro', url: window.location.href });
            } else {
              showToast('Ссылка скопирована в буфер');
            }
          }}
          variant="secondary"
          className="w-full py-4"
        >
          <Share2 className="w-4 h-4" /> Поделиться объявлением
        </CyberButton>

        <div className="space-y-6">
          <h4 className="font-black text-lg flex items-center gap-2 uppercase tracking-tighter text-slate-200">
            <MessageSquare className="w-5 h-5 text-primary" /> Комментарии <span className="text-primary/40">[{comments.length}]</span>
          </h4>
          <div className="space-y-4">
            {comments.map((c) => (
              <motion.div 
                initial={{ opacity: 0, x: c.isSeller ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                key={c.id} 
                className={cn(
                  "p-5 rounded-3xl relative",
                  c.isSeller 
                    ? "bg-primary/5 border border-primary/20 rounded-tr-none ml-8" 
                    : "bg-white/5 border border-white/5 rounded-tl-none"
                )}
              >
                <p className="text-[10px] font-black text-primary mb-2 uppercase tracking-widest">{c.user}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{c.text}</p>
                <p className={cn("text-[9px] mt-3 font-bold uppercase tracking-widest", c.isSeller ? "text-primary/40" : "text-slate-600")}>{c.time}</p>
              </motion.div>
            ))}
          </div>
          <div className="relative group">
            <input 
              className="w-full cyber-input rounded-2xl py-5 pl-6 pr-14 text-sm font-medium" 
              placeholder="Задать вопрос продавцу..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-primary active:scale-90 transition-transform p-2"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const SellerProfileScreen = ({ setScreen, startChat }: { setScreen: (s: Screen) => void; startChat: (name: string, item: string) => void }) => {
  const [activeTab, setActiveTab] = useState<'ads' | 'reviews'>('ads');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: '1',
      authorName: 'Иван П.',
      authorAvatar: 'https://picsum.photos/seed/user1/100/100',
      rating: 5,
      text: 'Отличный продавец! Товар полностью соответствует описанию. Быстро договорились о встрече.',
      date: '15.05.2023'
    },
    {
      id: '2',
      authorName: 'Мария С.',
      authorAvatar: 'https://picsum.photos/seed/user2/100/100',
      rating: 4,
      text: 'Все хорошо, но продавец немного опоздал на встречу. В остальном претензий нет.',
      date: '02.06.2023'
    }
  ]);

  const handleAddReview = () => {
    if (!newComment.trim()) return;
    const review: Review = {
      id: Date.now().toString(),
      authorName: 'Вы',
      authorAvatar: 'https://picsum.photos/seed/me/100/100',
      rating: newRating,
      text: newComment,
      date: new Date().toLocaleDateString('ru-RU')
    };
    setReviews([review, ...reviews]);
    setNewComment('');
    setNewRating(5);
    setShowReviewForm(false);
  };

  return (
    <div className="flex flex-col min-h-screen pb-32">
      <Header title="Профиль продавца" onBack={() => setScreen('ad_details')} />
      
      <div className="p-6 flex flex-col items-center gap-4">
        <div className="relative">
          <img src="https://picsum.photos/seed/seller/200/200" alt="Seller" className="w-24 h-24 rounded-full border-4 border-primary/20" />
          <div className="absolute bottom-0 right-0 bg-primary p-1.5 rounded-full border-4 border-background-dark">
            <CheckCircle2 className="w-4 h-4 text-black" />
          </div>
        </div>
        
        <div className="text-center">
          <h2 className="text-2xl font-bold">Александр Г.</h2>
          <p className="text-slate-500 text-sm">На Market с июля 2021</p>
          <div className="flex items-center justify-center gap-1 mt-2">
            {[1, 2, 3, 4, 5].map(i => (
              <Crown 
                key={i} 
                className={cn("w-4 h-4", i <= 5 ? "text-yellow-500" : "text-slate-700")} 
              />
            ))}
            <span className="text-sm font-bold ml-1">5.0</span>
            <span className="text-xs text-slate-500 ml-1">({reviews.length} отзывов)</span>
          </div>
        </div>

        <div className="flex gap-2 w-full max-w-sm mt-4">
          <button onClick={() => startChat('Александр Г.', 'Товары продавца')} className="flex-1 h-12 bg-primary text-black font-bold rounded-xl flex items-center justify-center gap-2">
            <MessageSquare className="w-5 h-5" /> Написать
          </button>
          <button className="flex-1 h-12 border border-slate-700 text-slate-300 font-bold rounded-xl flex items-center justify-center gap-2">
            <Phone className="w-5 h-5" /> Позвонить
          </button>
        </div>
      </div>

      <div className="px-6">
        <div className="flex border-b border-white/10 mb-6">
          <button 
            onClick={() => setActiveTab('ads')}
            className={cn(
              "flex-1 py-3 text-sm font-bold transition-colors relative",
              activeTab === 'ads' ? "text-primary" : "text-slate-500"
            )}
          >
            Объявления
            {activeTab === 'ads' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={cn(
              "flex-1 py-3 text-sm font-bold transition-colors relative",
              activeTab === 'reviews' ? "text-primary" : "text-slate-500"
            )}
          >
            Отзывы
            {activeTab === 'reviews' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
        </div>

        {activeTab === 'ads' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Активные товары</h3>
              <span className="text-xs text-slate-500">14 товаров</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {MOCK_ADS.map((ad) => (
                <div key={ad.id} onClick={() => setScreen('ad_details')} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden cursor-pointer group">
                  <div className="relative aspect-square overflow-hidden">
                    <img src={ad.image} alt={ad.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-3">
                    <h4 className="font-bold text-[10px] truncate uppercase tracking-tight text-slate-300">{ad.title}</h4>
                    <p className="text-primary font-bold mt-1">{ad.price.toLocaleString()} ₽</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Отзывы покупателей</h3>
              <button 
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full"
              >
                {showReviewForm ? 'Отмена' : 'Оставить отзыв'}
              </button>
            </div>

            <AnimatePresence>
              {showReviewForm && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-4 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 uppercase">Ваша оценка:</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(i => (
                          <button key={i} onClick={() => setNewRating(i)}>
                            <Crown className={cn("w-5 h-5", i <= newRating ? "text-yellow-500" : "text-slate-700")} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea 
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Поделитесь впечатлениями о сделке..."
                      className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm h-24 resize-none focus:ring-1 focus:ring-primary/50"
                    />
                    <button 
                      onClick={handleAddReview}
                      className="w-full py-3 bg-primary text-black font-bold rounded-xl active:scale-95 transition-transform"
                    >
                      Опубликовать отзыв
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              {reviews.map(review => (
                <div key={review.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <img src={review.authorAvatar} alt={review.authorName} className="w-10 h-10 rounded-full" />
                      <div>
                        <h4 className="font-bold text-sm">{review.authorName}</h4>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map(i => (
                            <Crown key={i} className={cn("w-3 h-3", i <= review.rating ? "text-yellow-500" : "text-slate-700")} />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium">{review.date}</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const AllAdsScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => {
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [selectedSubCategory, setSelectedSubCategory] = useState('Все');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);
  
  const categories = ['Все', 'Электроника', 'Транспорт', 'Одежда', 'Недвижимость'];
  
  const filteredAds = MOCK_ADS.filter(ad => {
    const matchesCategory = selectedCategory === 'Все' || ad.category === selectedCategory;
    const matchesSubCategory = selectedSubCategory === 'Все' || ad.title.toLowerCase().includes(selectedSubCategory.toLowerCase());
    const matchesSearch = ad.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = !maxPrice || ad.price <= parseInt(maxPrice);
    return matchesCategory && matchesSubCategory && matchesSearch && matchesPrice;
  });

  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-32">
      <Header title="Все объявления" onBack={() => setScreen('home')} />
      
      <div className="sticky top-[73px] z-40 bg-background-dark/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-12 text-sm focus:ring-2 focus:ring-primary/50 transition-all"
            placeholder="Поиск по всем объявлениям..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-colors",
              showFilters ? "bg-primary text-black" : "text-slate-500 hover:text-primary"
            )}
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden space-y-4"
            >
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase text-slate-500">Цена до (₽)</p>
                <input 
                  type="number" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-sm"
                  placeholder="Любая цена"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setSelectedSubCategory('Все');
              }}
              className={cn(
                "px-4 py-1.5 rounded-full text-[10px] font-bold whitespace-nowrap transition-all border",
                selectedCategory === cat 
                  ? "bg-primary text-black border-primary" 
                  : "bg-white/5 text-slate-400 border-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {(selectedCategory === 'Электроника' || selectedCategory === 'Транспорт') && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            <button 
              onClick={() => setSelectedSubCategory('Все')}
              className={cn(
                "px-3 py-1 rounded-lg text-[9px] font-bold whitespace-nowrap transition-colors border",
                selectedSubCategory === 'Все' ? "bg-primary/20 text-primary border-primary/30" : "bg-white/5 border-white/5 text-slate-500"
              )}
            >
              Все
            </button>
            {(selectedCategory === 'Электроника' ? ['iPhone', 'MacBook', 'Watch', 'Sony', 'Samsung'] : ['Lada', 'BMW', 'Вело']).map(sub => (
              <button 
                key={sub} 
                onClick={() => setSelectedSubCategory(sub)}
                className={cn(
                  "px-3 py-1 rounded-lg text-[9px] font-bold whitespace-nowrap transition-colors border",
                  selectedSubCategory === sub ? "bg-primary/20 text-primary border-primary/30" : "bg-white/5 border-white/5 text-slate-500"
                )}
              >
                {sub}
              </button>
            ))}
          </motion.div>
        )}
      </div>

      <div className="px-6 space-y-4">
        {filteredAds.map((ad) => (
          <div 
            key={ad.id} 
            onClick={() => setScreen('ad_details')}
            className="bg-white/5 border border-white/10 rounded-2xl p-3 flex gap-4 items-center cursor-pointer hover:bg-white/10 transition-colors"
          >
            <div className="relative shrink-0">
              <img src={ad.image} alt={ad.title} className="w-24 h-24 rounded-xl object-cover" />
              {ad.isUrgent && (
                <div className="absolute top-1 left-1 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm flex items-center gap-0.5">
                  <Flame className="w-2 h-2" /> СРОЧНО
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <h4 className="font-bold truncate text-sm uppercase tracking-tight">{ad.title}</h4>
                {ad.isTop && (
                  <span className="bg-yellow-400 text-black text-[8px] font-bold px-1.5 py-0.5 rounded-sm">В ТОПЕ</span>
                )}
              </div>
              <p className="text-lg font-bold text-primary mt-1">{ad.price.toLocaleString()} ₽</p>
              <div className="flex flex-col gap-1 mt-2">
                <div className="flex items-center gap-1 text-slate-500 text-[10px]">
                  <MapPin className="w-3 h-3" /> {ad.location}
                </div>
                <div className="flex items-center gap-3 text-slate-500 text-[10px]">
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {ad.views}</span>
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {ad.favorites}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MyAdsScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <div className="flex flex-col min-h-screen bg-background-dark pb-32">
    <Header title="Мои объявления" onBack={() => setScreen('profile')} />
    <div className="p-6 space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        <span className="px-4 py-1.5 rounded-full bg-primary text-black text-xs font-bold whitespace-nowrap">Активные (3)</span>
        <span className="px-4 py-1.5 rounded-full bg-white/5 text-slate-400 border border-white/10 text-xs font-medium whitespace-nowrap">Архив (12)</span>
        <span className="px-4 py-1.5 rounded-full bg-white/5 text-slate-400 border border-white/10 text-xs font-medium whitespace-nowrap">Черновики (1)</span>
      </div>
      
      <div className="space-y-4">
        {MOCK_ADS.slice(0, 3).map((ad) => (
          <div key={ad.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-4">
            <div className="flex gap-4 items-center">
              <img src={ad.image} alt={ad.title} className="w-20 h-20 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <h4 className="font-bold truncate">{ad.title}</h4>
                <p className="text-primary font-bold mt-1">{ad.price.toLocaleString()} ₽</p>
                <div className="flex items-center gap-3 mt-1 text-slate-500 text-xs">
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {ad.views}</span>
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {ad.favorites}</span>
                </div>
              </div>
              <button className="p-2 text-slate-500"><MoreVertical className="w-5 h-5" /></button>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-primary/10 text-primary text-xs font-bold rounded-lg border border-primary/20">Редактировать</button>
              <button className="flex-1 py-2 bg-blue-600/10 text-blue-400 text-xs font-bold rounded-lg border border-blue-600/20">Поднять в ТОП</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const UrgentAdsScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => {
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const categories = ['Все', 'Электроника', 'Транспорт', 'Одежда', 'Недвижимость'];
  
  const urgentAds = MOCK_ADS.filter(ad => {
    const matchesUrgent = ad.isUrgent;
    const matchesCategory = selectedCategory === 'Все' || ad.category === selectedCategory;
    return matchesUrgent && matchesCategory;
  });
  
  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-32">
      <Header title="Срочные объявления" onBack={() => setScreen('home')} />
      
      <div className="sticky top-[73px] z-40 bg-background-dark/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 space-y-4">
        <div className="flex items-center gap-3">
          <Flame className="w-6 h-6 text-red-500 animate-pulse" />
          <div>
            <h3 className="text-sm font-bold text-red-500 uppercase tracking-tight">Горящие предложения</h3>
            <p className="text-[9px] text-red-500/70 uppercase tracking-widest font-bold">Обновлено только что</p>
          </div>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-4 py-1.5 rounded-full text-[10px] font-bold whitespace-nowrap transition-all border",
                selectedCategory === cat 
                  ? "bg-red-500 text-white border-red-500" 
                  : "bg-white/5 text-slate-400 border-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      
      <div className="px-6 space-y-4 mt-4">
        {urgentAds.map((ad) => (
          <div 
            key={ad.id} 
            onClick={() => setScreen('ad_details')}
            className="bg-white/5 border border-red-500/20 rounded-2xl p-3 flex gap-4 items-center cursor-pointer hover:bg-white/10 transition-colors relative overflow-hidden"
          >
            <div className="absolute -right-8 -top-8 w-20 h-20 bg-red-600/5 rounded-full blur-2xl" />
            <div className="relative shrink-0">
              <img src={ad.image} alt={ad.title} className="w-24 h-24 rounded-xl object-cover border border-red-500/30" />
              <div className="absolute top-1 left-1 bg-red-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm flex items-center gap-0.5">
                <Zap className="w-2 h-2" /> СРОЧНО
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold truncate text-sm uppercase tracking-tight">{ad.title}</h4>
              <p className="text-lg font-bold text-red-500 mt-1">{ad.price.toLocaleString()} ₽</p>
              <div className="flex flex-col gap-1 mt-2">
                <div className="flex items-center gap-1 text-slate-500 text-[10px]">
                  <MapPin className="w-3 h-3" /> {ad.location}
                </div>
                <div className="flex items-center gap-3 text-slate-500 text-[10px]">
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {ad.views}</span>
                  <span className="flex items-center gap-1 text-red-400"><Flame className="w-3 h-3" /> Горячее</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const RegistrationScreen = ({ 
  setScreen, 
  showToast, 
  setUserProfile 
}: { 
  setScreen: (s: Screen) => void; 
  showToast: (m: string) => void;
  setUserProfile: (p: UserProfile) => void;
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    terms: false
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      showToast('Заполните все поля');
      return;
    }
    if (!formData.terms) {
      showToast('Примите условия использования');
      return;
    }

    const newUser: RegisteredUser = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      username: formData.email.split('@')[0],
      avatar: `https://picsum.photos/seed/${formData.email}/200/200`,
      location: 'Тверь',
      stats: {
        views: 0,
        favorites: 0,
        activeAds: 0
      }
    };

    // Save to localStorage
    const users = JSON.parse(localStorage.getItem('tver_market_users') || '[]');
    if (users.find((u: RegisteredUser) => u.email === newUser.email)) {
      showToast('Пользователь с таким email уже существует');
      return;
    }
    
    users.push(newUser);
    localStorage.setItem('tver_market_users', JSON.stringify(users));
    
    setUserProfile(newUser);
    showToast('Регистрация успешна!');
    setScreen('profile');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-black to-slate-950">
      <Header title="Tver Market" onBack={() => setScreen('home')} />
      <div className="flex-1 px-8 py-12 flex flex-col max-w-md mx-auto w-full">
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight mb-2">Регистрация</h1>
          <p className="text-slate-400">Создайте аккаунт, чтобы начать покупки</p>
        </div>
        
        <form className="space-y-5" onSubmit={handleRegister}>
          <div className="space-y-2">
            <span className="text-slate-300 text-sm font-medium px-1">Имя</span>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                type="text"
                className="w-full bg-primary/5 border border-primary/20 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Иван Иванов"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <span className="text-slate-300 text-sm font-medium px-1">Email</span>
            <div className="relative">
              <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                type="email"
                className="w-full bg-primary/5 border border-primary/20 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="example@mail.ru"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <span className="text-slate-300 text-sm font-medium px-1">Телефон</span>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                type="tel"
                className="w-full bg-primary/5 border border-primary/20 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="+7 (900) 000-00-00"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <span className="text-slate-300 text-sm font-medium px-1">Пароль</span>
            <div className="relative">
              <Settings className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                type="password"
                className="w-full bg-primary/5 border border-primary/20 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-start gap-3 px-1">
            <input 
              type="checkbox" 
              className="mt-1 rounded border-primary/30 bg-primary/10 text-primary focus:ring-primary" 
              id="terms" 
              checked={formData.terms}
              onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
            />
            <label htmlFor="terms" className="text-sm text-slate-400 leading-tight">
              Я согласен с <span className="text-primary hover:underline">Условиями использования</span> и <span className="text-primary hover:underline">Политикой конфиденциальности</span>
            </label>
          </div>

          <button type="submit" className="w-full py-4 bg-primary text-black font-bold text-lg rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-transform mt-4">
            Создать аккаунт
          </button>
        </form>

        <div className="mt-auto pt-8 text-center">
          <p className="text-slate-400">
            Уже есть аккаунт? <button onClick={() => setScreen('login')} className="text-primary font-semibold hover:underline">Войти</button>
          </p>
        </div>
      </div>
    </div>
  );
};

const LoginScreen = ({ 
  setScreen, 
  showToast, 
  setUserProfile 
}: { 
  setScreen: (s: Screen) => void; 
  showToast: (m: string) => void;
  setUserProfile: (p: UserProfile) => void;
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Заполните все поля');
      return;
    }

    const users = JSON.parse(localStorage.getItem('tver_market_users') || '[]');
    const user = users.find((u: RegisteredUser) => u.email === email);

    if (!user) {
      showToast('Пользователь не найден');
      return;
    }

    if (user.password !== password) {
      showToast('Неверный пароль');
      return;
    }

    setUserProfile(user);
    showToast('С возвращением!');
    setScreen('profile');
  };

  return (
    <div className="flex flex-col min-h-screen bg-black relative overflow-hidden">
      <CyberBackground />
      
      <div className="flex-1 px-8 py-20 flex flex-col items-center max-w-md mx-auto w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-primary/30 rotate-12 float">
            <Zap className="w-10 h-10 text-primary fill-current" />
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-gradient mb-4">TVER MARKET</h1>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Тверская торговая сеть нового поколения</p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full space-y-6 glass-card p-8 rounded-[2.5rem]" 
          onSubmit={handleLogin}
        >
          <div className="space-y-2">
            <span className="text-slate-300 text-sm font-medium">Email</span>
            <input 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/50" 
              placeholder="example@mail.ru" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300 text-sm font-medium">Пароль</span>
              <button type="button" onClick={() => setScreen('password_recovery')} className="text-primary text-xs font-medium">Забыли пароль?</button>
            </div>
            <input 
              type="password" 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/50" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="w-full py-4 bg-primary text-black font-bold text-lg rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-transform">
            Войти
          </button>
        </motion.form>

        <div className="w-full mt-12">
          <div className="relative flex items-center justify-center mb-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
            <span className="relative px-4 bg-black text-[10px] font-bold uppercase tracking-widest text-slate-500">или войти через</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-colors">
              <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
              <span className="text-sm font-medium">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-colors">
              <Send className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium">Telegram</span>
            </button>
          </div>
        </div>

        <div className="mt-auto pt-12">
          <p className="text-slate-400">
            Нет аккаунта? <button onClick={() => setScreen('registration')} className="text-primary font-semibold hover:underline">Зарегистрироваться</button>
          </p>
        </div>
      </div>
    </div>
  );
};

const SettingsScreen = ({ 
  setScreen, 
  userProfile, 
  setUserProfile, 
  showToast,
  onLogout
}: { 
  setScreen: (s: Screen) => void;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  showToast: (m: string) => void;
  onLogout: () => void;
}) => {
  const [editProfile, setEditProfile] = useState(userProfile);

  const handleSave = () => {
    setUserProfile(editProfile);
    showToast('Профиль обновлен');
    setScreen('profile');
  };

  const handleAvatarChange = () => {
    // Simulating avatar change with a random picsum seed
    const newAvatar = `https://picsum.photos/seed/${Math.random().toString(36).substring(7)}/200/200`;
    setEditProfile({ ...editProfile, avatar: newAvatar });
    showToast('Аватар обновлен');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-black to-slate-950 pb-20">
      <Header title="Настройки" onBack={() => setScreen('profile')} />
      <main className="px-6 py-8 space-y-8">
        <section className="flex flex-col items-center gap-4 mb-8">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full border-2 border-primary/20 overflow-hidden">
              <img src={editProfile.avatar} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <button 
              onClick={handleAvatarChange}
              className="absolute bottom-0 right-0 p-2 bg-primary text-black rounded-full shadow-lg active:scale-90 transition-transform"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs font-bold text-primary uppercase tracking-widest">Нажмите на камеру, чтобы сменить фото</p>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary/80">
            <User className="w-4 h-4" />
            <h2 className="text-xs font-bold uppercase tracking-widest">Личные данные</h2>
          </div>
          <div className="space-y-4">
            <div className="bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl p-4">
              <span className="block text-[10px] font-bold uppercase text-primary/60 tracking-tighter mb-1">Имя</span>
              <input 
                className="w-full bg-transparent border-none p-0 focus:ring-0 font-medium text-slate-100" 
                value={editProfile.name}
                onChange={(e) => setEditProfile({ ...editProfile, name: e.target.value })}
              />
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl p-4">
              <span className="block text-[10px] font-bold uppercase text-primary/60 tracking-tighter mb-1">Username</span>
              <div className="flex items-center gap-1">
                <span className="text-primary/50">@</span>
                <input 
                  className="w-full bg-transparent border-none p-0 focus:ring-0 font-medium text-slate-100" 
                  value={editProfile.username}
                  onChange={(e) => setEditProfile({ ...editProfile, username: e.target.value })}
                />
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 focus-within:border-primary/50 transition-colors">
              <span className="block text-[10px] font-bold uppercase text-primary/60 tracking-tighter mb-1">Телефон</span>
              <input 
                type="tel"
                className="w-full bg-transparent border-none p-0 focus:ring-0 font-medium text-slate-100 placeholder:text-slate-600" 
                placeholder="+7 (000) 000-00-00"
                value={editProfile.phone}
                onChange={(e) => setEditProfile({ ...editProfile, phone: e.target.value })}
              />
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl p-4">
              <span className="block text-[10px] font-bold uppercase text-primary/60 tracking-tighter mb-1">Email</span>
              <input 
                className="w-full bg-transparent border-none p-0 focus:ring-0 font-medium text-slate-100" 
                value={editProfile.email}
                onChange={(e) => setEditProfile({ ...editProfile, email: e.target.value })}
              />
            </div>
          </div>
        </section>

        <button 
          onClick={handleSave}
          className="w-full py-4 bg-primary text-black font-bold rounded-2xl shadow-xl shadow-primary/20 active:scale-95 transition-transform"
        >
          Сохранить изменения
        </button>

        <section className="space-y-4">
        <div className="flex items-center gap-2 text-primary/80">
          <Bell className="w-4 h-4" />
          <h2 className="text-xs font-bold uppercase tracking-widest">Уведомления</h2>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl divide-y divide-white/5">
          {[
            { label: 'Push-уведомления', checked: true },
            { label: 'Email рассылки', checked: false },
            { label: 'SMS оповещения', checked: true },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between p-4">
              <span className="text-sm font-medium">{item.label}</span>
              <div className={cn("w-11 h-6 rounded-full relative transition-colors", item.checked ? "bg-primary" : "bg-slate-700")}>
                <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", item.checked ? "right-1" : "left-1")} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-primary/80">
          <Settings className="w-4 h-4" />
          <h2 className="text-xs font-bold uppercase tracking-widest">Приложение</h2>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden">
          <button className="w-full flex items-center justify-between p-4 hover:bg-white/5">
            <div className="flex items-center gap-3"><Languages className="w-5 h-5 text-slate-400" /> <span className="text-sm">Язык</span></div>
            <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded">Русский</span>
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-white/5 border-t border-white/5">
            <div className="flex items-center gap-3"><Moon className="w-5 h-5 text-slate-400" /> <span className="text-sm">Тема</span></div>
            <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded">Темная</span>
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-primary/80">
          <HelpCircle className="w-4 h-4" />
          <h2 className="text-xs font-bold uppercase tracking-widest">Поддержка</h2>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden">
          {[
            { label: 'Центр помощи', icon: HelpCircle },
            { label: 'Политика конфиденциальности', icon: ShieldCheck },
            { label: 'Условия использования', icon: FileText },
          ].map((item, idx) => (
            <button key={item.label} className={cn("w-full flex items-center gap-3 p-4 hover:bg-white/5", idx > 0 && "border-t border-white/5")}>
              <item.icon className="w-5 h-5 text-slate-400" />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      <button onClick={onLogout} className="w-full py-4 rounded-2xl border border-red-500/30 text-red-500 font-bold flex items-center justify-center gap-2 hover:bg-red-500/10 transition-colors">
        <LogOut className="w-5 h-5" /> Выйти из аккаунта
      </button>
      <p className="text-center text-[10px] text-slate-500 uppercase tracking-[0.2em]">Tver Market v2.4.0 • 2024</p>
    </main>
  </div>
);
};

const PremiumScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <div className="flex flex-col min-h-screen bg-black pb-40">
    <Header title="Tver Market Premium" onBack={() => setScreen('profile')} />
    <div className="pt-12 pb-8 px-6 text-center">
      <Crown className="w-12 h-12 gold-text mx-auto mb-4" />
      <h1 className="text-3xl font-bold gold-text mb-2">Tver Market Premium</h1>
      <p className="text-slate-400 max-w-xs mx-auto">Ускорьте продажи и выделитесь среди тысяч других продавцов</p>
    </div>

    <div className="px-6 space-y-6">
      <h2 className="text-xs font-bold uppercase tracking-widest text-primary/60">Ваши преимущества</h2>
      <div className="space-y-3">
        {[
          { title: 'Приоритет в поиске', desc: 'Объявления всегда сверху', icon: Zap },
          { title: 'Золотая рамка', desc: 'Ваше объявление будет сиять', icon: Crown },
          { title: 'Поднятие в ТОП', desc: 'Автоматически 3 раза в неделю', icon: Zap },
          { title: 'Без рекламы', desc: 'Чистый интерфейс', icon: X },
        ].map((item) => (
          <div key={item.title} className="bg-white/5 border border-primary/20 p-4 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <item.icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold">{item.title}</h3>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xs font-bold uppercase tracking-widest text-primary/60 pt-4">Выберите тариф</h2>
      <div className="space-y-4">
        {[
          { title: 'Старт', desc: '1 месяц', price: '490₽' },
          { title: 'Выгода', desc: '3 месяца', price: '990₽', oldPrice: '1470₽', popular: true },
          { title: 'Максимум', desc: '1 год', price: '2990₽', oldPrice: '5880₽' },
        ].map((plan) => (
          <div 
            key={plan.title}
            onClick={() => setScreen('payment_method')}
            className={cn(
              "p-5 rounded-2xl flex justify-between items-center relative overflow-hidden cursor-pointer transition-all",
              plan.popular ? "bg-primary/10 border border-primary shadow-[0_0_20px_rgba(212,175,55,0.1)]" : "bg-white/5 border border-white/5"
            )}
          >
            {plan.popular && <div className="absolute top-0 right-0 gold-gradient text-black text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase">Популярно</div>}
            <div>
              <h4 className={cn("text-lg font-bold", plan.popular && "gold-text")}>{plan.title}</h4>
              <p className="text-slate-400 text-sm">{plan.desc}</p>
            </div>
            <div className="text-right">
              <span className={cn("text-xl font-bold", plan.popular && "text-primary")}>{plan.price}</span>
              {plan.oldPrice && <p className="text-[10px] text-slate-500 line-through">{plan.oldPrice}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="fixed bottom-24 left-0 right-0 px-6">
      <button onClick={() => setScreen('payment_method')} className="w-full gold-gradient text-black font-bold py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
        Активировать Premium <Zap className="w-5 h-5" />
      </button>
    </div>
  </div>
);

const PaymentMethodScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <div className="flex flex-col min-h-screen bg-black">
    <Header title="Способ оплаты" onBack={() => setScreen('premium')} />
    
    <div className="p-6 space-y-8">
      <div className="bg-white/5 border border-white/5 p-6 rounded-3xl text-center">
        <p className="text-slate-400 text-sm mb-1 uppercase tracking-widest">К оплате</p>
        <h2 className="text-4xl font-bold text-white">990₽</h2>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-primary/60">Выберите способ</h3>
        
        {[
          { id: 'card', name: 'Банковская карта', icon: CreditCard, desc: 'Visa, Mastercard, МИР' },
          { id: 'sbp', name: 'СБП', icon: QrCode, desc: 'Система быстрых платежей' },
          { id: 'wallet', name: 'Электронный кошелек', icon: Wallet, desc: 'ЮMoney, QIWI' },
        ].map((method) => (
          <button 
            key={method.id}
            onClick={() => setScreen('payment')}
            className="w-full bg-white/5 border border-white/5 p-5 rounded-2xl flex items-center gap-4 hover:bg-white/10 transition-colors group text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <method.icon className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-white">{method.name}</h4>
              <p className="text-xs text-slate-500">{method.desc}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-700" />
          </button>
        ))}
      </div>

      <div className="pt-4">
        <p className="text-[10px] text-slate-500 text-center leading-relaxed">
          Нажимая на кнопку оплаты, вы соглашаетесь с условиями <br />
          <span className="text-primary/60 underline">публичной оферты</span> и <span className="text-primary/60 underline">политикой конфиденциальности</span>
        </p>
      </div>
    </div>
  </div>
);

const PaymentSuccessScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <div className="flex flex-col min-h-screen bg-slate-950 items-center justify-center px-8 text-center">
    <div className="relative mb-8">
      <div className="absolute inset-0 bg-gold/30 blur-3xl rounded-full" />
      <div className="relative w-32 h-32 rounded-full border-4 border-gold bg-black flex items-center justify-center shadow-[0_0_50px_rgba(255,215,0,0.3)]">
        <CheckCircle2 className="w-16 h-16 text-gold" />
      </div>
    </div>

    <h1 className="gold-text text-4xl font-bold mb-4">Оплата прошла успешно!</h1>
    <p className="text-slate-300 mb-12">Теперь вам доступны все возможности Premium статуса</p>

    <div className="w-full max-w-sm mb-12">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-gold/30 p-6 rounded-2xl text-left relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl" />
        <div className="flex justify-between items-start mb-6">
          <div className="bg-gold/20 p-2 rounded-lg"><Crown className="w-6 h-6 text-gold" /></div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full">Active</span>
        </div>
        <h3 className="text-2xl font-bold mb-1">Tver Market Premium</h3>
        <p className="text-gold text-sm font-medium">Подписка активирована</p>
        <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center">
          <span className="text-slate-400 text-xs">Доступ к эксклюзивным функциям</span>
          <CheckCircle2 className="w-4 h-4 text-gold/50" />
        </div>
      </div>
    </div>

    <button onClick={() => setScreen('profile')} className="w-full max-w-sm py-4 gold-gradient text-black font-bold text-lg rounded-2xl active:scale-95 transition-transform">
      Вернуться в профиль
    </button>
  </div>
);

const AddAdScreen = ({ setScreen, showToast }: { setScreen: (s: Screen) => void; showToast: (m: string) => void }) => (
  <div className="flex flex-col min-h-screen pb-32">
    <Header title="Новое объявление" onBack={() => setScreen('home')} />
    <div className="p-8 space-y-8">
      <div className="text-center">
        <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-primary/20 rotate-6 float">
          <PlusCircle className="w-10 h-10 text-primary" />
        </div>
        <h2 className="text-3xl font-black tracking-tighter uppercase text-gradient">Создать лот</h2>
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-2">Заполните данные для публикации в сети</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Категория</label>
          <div className="grid grid-cols-2 gap-3">
            {['Электроника', 'Транспорт', 'Одежда', 'Дом'].map(cat => (
              <button key={cat} className="glass-card py-4 rounded-2xl text-xs font-bold uppercase tracking-tighter hover:border-primary/40 transition-all">{cat}</button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Фотографии</label>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            <button className="w-24 h-24 shrink-0 glass-card rounded-2xl flex flex-col items-center justify-center gap-2 border-dashed border-primary/30 text-primary hover:bg-primary/5 transition-all">
              <Camera className="w-6 h-6" />
              <span className="text-[8px] font-black uppercase tracking-tighter">Добавить</span>
            </button>
            {[1, 2].map(i => (
              <div key={i} className="w-24 h-24 shrink-0 glass-card rounded-2xl overflow-hidden opacity-40">
                <img src={`https://picsum.photos/seed/add-${i}/200/200`} className="w-full h-full object-cover grayscale" alt="Preview" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Название</label>
          <input className="cyber-input w-full rounded-2xl py-4 px-6 text-sm font-medium" placeholder="Что вы продаете?" />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Цена (₽)</label>
          <input type="number" className="cyber-input w-full rounded-2xl py-4 px-6 text-sm font-medium" placeholder="0.00" />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Описание</label>
          <textarea className="cyber-input w-full rounded-2xl py-4 px-6 text-sm font-medium min-h-[120px]" placeholder="Расскажите подробнее о товаре..." />
        </div>

        <CyberButton onClick={() => { showToast('Объявление отправлено на модерацию'); setScreen('home'); }} className="w-full py-5 mt-4">
          Опубликовать в сети
        </CyberButton>
      </div>
    </div>
  </div>
);

const FavoritesScreen = ({ 
  setScreen, 
  favorites, 
  toggleFavorite 
}: { 
  setScreen: (s: Screen) => void;
  favorites: Ad[];
  toggleFavorite: (ad: Ad) => void;
}) => (
  <div className="flex flex-col min-h-screen pb-32">
    <Header title="Избранное" onBack={() => setScreen('home')} />
    <div className="px-4 py-4">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        <span className="px-4 py-1.5 rounded-full bg-primary text-black text-[10px] font-black uppercase tracking-widest shadow-[0_0_10px_rgba(16,183,127,0.3)]">Все ({favorites.length})</span>
      </div>
    </div>
    <main className="flex-1 flex flex-col gap-4 px-4">
      {favorites.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10 float">
            <Heart className="w-10 h-10 text-slate-700" />
          </div>
          <h3 className="text-xl font-black uppercase tracking-tight mb-2">Пусто</h3>
          <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">Ваш список желаний пока не содержит данных</p>
          <CyberButton onClick={() => setScreen('home')} variant="secondary" className="mt-8">Найти товары</CyberButton>
        </div>
      ) : (
        <div className="space-y-4">
          {favorites.map((ad) => (
            <AdCard key={ad.id} ad={ad} onClick={() => setScreen('ad_details')} />
          ))}
        </div>
      )}
    </main>
  </div>
);

const ReferralScreen = ({ setScreen, showToast, onClaimBonus }: { setScreen: (s: Screen) => void; showToast: (m: string) => void; onClaimBonus: () => void }) => {
  const [code] = useState('TVER-' + Math.random().toString(36).substring(7).toUpperCase());
  
  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-32">
      <Header title="Реферальная программа" onBack={() => setScreen('profile')} />
      <main className="p-6 space-y-8">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
            <Crown className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Приглашайте друзей</h2>
          <p className="text-slate-400 text-sm">За каждого приглашенного друга вы получите <span className="text-primary font-bold">2 дня премиума</span> бесплатно!</p>
        </div>

        <div className="bg-card-dark p-6 rounded-3xl border border-primary/10 space-y-4">
          <p className="text-xs font-bold uppercase text-slate-500 text-center">Ваш промокод</p>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
            <span className="text-xl font-mono font-bold tracking-widest">{code}</span>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(code);
                showToast('Код скопирован');
              }}
              className="text-primary"
            >
              <FileText className="w-5 h-5" />
            </button>
          </div>
          <button 
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: 'Tver Market', text: `Присоединяйся к Tver Market по моему коду ${code} и получи бонусы!`, url: window.location.href });
              } else {
                showToast('Ссылка скопирована');
              }
            }}
            className="w-full py-4 bg-primary text-black font-bold rounded-2xl shadow-lg shadow-primary/20"
          >
            Поделиться ссылкой
          </button>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold">Ваша статистика</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <p className="text-2xl font-bold">0</p>
              <p className="text-xs text-slate-500">Приглашено</p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <p className="text-2xl font-bold">0</p>
              <p className="text-xs text-slate-500">Бонусов получено</p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => {
            onClaimBonus();
            showToast('Бонус активирован! +2 дня премиума');
            setScreen('profile');
          }}
          className="w-full py-4 border border-primary/20 text-primary font-bold rounded-2xl bg-primary/5"
        >
          Активировать бонус (тест)
        </button>
      </main>
    </div>
  );
};

const ChatsScreen = ({ 
  setScreen, 
  chats, 
  setChats, 
  activeChat, 
  setActiveChat,
  userProfile
}: { 
  setScreen: (s: Screen) => void;
  chats: Chat[];
  setChats: React.Dispatch<React.SetStateAction<Chat[]>>;
  activeChat: number | null;
  setActiveChat: (id: number | null) => void;
  userProfile: UserProfile;
}) => {
  const [message, setMessage] = useState('');
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    if (activeChat !== null) {
      scrollToBottom();
    }
  }, [activeChat, chats]);

  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!message.trim() || activeChat === null) return;
    
    const userMessage = message;
    setMessage('');

    const updatedChats = chats.map(c => {
      if (c.id === activeChat) {
        return {
          ...c,
          text: userMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          unread: 0,
          messages: [...(c.messages || []), { 
            text: userMessage, 
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), 
            isMe: true 
          }]
        };
      }
      return c;
    });
    setChats(updatedChats);

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setChats(prevChats => prevChats.map(c => {
        if (c.id === activeChat) {
          const replies = [
            "Хорошо, я подумаю.",
            "Договорились!",
            "А где мы можем встретиться?",
            "Цена окончательная?",
            "Спасибо за информацию.",
            "Я вам перезвоню позже."
          ];
          const randomReply = replies[Math.floor(Math.random() * replies.length)];
          return {
            ...c,
            text: randomReply,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            messages: [...(c.messages || []), { 
              text: randomReply, 
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), 
              isMe: false 
            }]
          };
        }
        return c;
      }));
    }, 2000);
  };

  const deleteChat = (id: number) => {
    setChats(chats.filter(c => c.id !== id));
    if (activeChat === id) setActiveChat(null);
  };

  if (activeChat !== null) {
    const chat = chats.find(c => c.id === activeChat)!;
    return (
      <div className="flex flex-col h-screen bg-black relative">
        <header className="sticky top-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/5 px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setActiveChat(null)} className="p-2 rounded-full bg-white/5 text-primary">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src={`https://picsum.photos/seed/chat-${activeChat}/100/100`} className="h-10 w-10 rounded-full border border-primary/20" alt={chat.name} referrerPolicy="no-referrer" />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-primary rounded-full border-2 border-black animate-pulse" />
              </div>
              <div>
                <h3 className="font-black text-sm uppercase tracking-tight text-slate-100">{chat.name}</h3>
                <p className="text-[9px] text-primary font-bold uppercase tracking-widest">В сети</p>
              </div>
            </div>
          </div>
          <button className="p-2 text-slate-500"><MoreVertical className="w-5 h-5" /></button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
          <div className="text-center py-4">
            <span className="px-3 py-1 bg-white/5 rounded-full text-[9px] font-black text-slate-500 uppercase tracking-widest border border-white/5">Зашифрованное соединение</span>
          </div>
          
          {chat.messages?.map((m, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              key={i} 
              className={cn(
                "max-w-[80%] p-4 rounded-2xl relative group transition-all",
                m.isMe 
                  ? "bg-primary/10 border border-primary/20 ml-auto rounded-tr-none" 
                  : "bg-white/5 border border-white/5 mr-auto rounded-tl-none"
              )}
            >
              {m.isMe && (userProfile.role === 'admin' || userProfile.role === 'support') && activeChat === 999 && (
                <span className="absolute -top-2 right-2 bg-primary text-black text-[7px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest shadow-lg">Support Reply</span>
              )}
              <p className="text-sm text-slate-200 leading-relaxed">{m.text}</p>
              <p className={cn("text-[8px] mt-2 font-bold uppercase tracking-widest", m.isMe ? "text-primary/40" : "text-slate-600")}>{m.time}</p>
            </motion.div>
          ))}
          {isTyping && (
            <div className="bg-white/5 border border-white/5 p-3 rounded-2xl rounded-tl-none mr-auto flex gap-1 items-center">
              <div className="w-1 h-1 bg-primary rounded-full animate-bounce" />
              <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-black/40 backdrop-blur-md border-t border-white/5">
          <div className="relative group">
            <input 
              className="w-full cyber-input rounded-2xl py-4 pl-6 pr-14 text-sm font-medium" 
              placeholder="Введите сообщение..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-primary active:scale-90 transition-transform p-2"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pb-32">
      <header className="flex flex-col gap-4 px-6 pt-8 pb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setScreen('home')} className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-3xl font-black tracking-tighter uppercase text-gradient">Чаты</h1>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-500 border border-white/10">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/40 group-focus-within:text-primary transition-colors" />
          <input className="cyber-input block w-full rounded-xl py-3 pl-12 pr-4 text-sm font-medium" placeholder="Поиск по зашифрованным каналам" />
        </div>
      </header>
      <main className="flex-1 overflow-y-auto px-6 space-y-3 no-scrollbar">
        {chats.map((chat, idx) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={chat.id} 
            onClick={() => setActiveChat(chat.id)}
            className={cn(
              "glass-card flex items-center gap-4 rounded-2xl p-4 transition-all cursor-pointer group", 
              chat.unread > 0 ? "border-primary/30 bg-primary/5" : "border-white/5"
            )}
          >
            <div className="relative flex-shrink-0">
              <img src={`https://picsum.photos/seed/chat-${idx}/100/100`} className={cn("h-14 w-14 rounded-full border-2 transition-transform group-hover:scale-105", chat.unread > 0 ? "border-primary" : "border-white/10")} alt={chat.name} referrerPolicy="no-referrer" />
              {chat.unread > 0 && <div className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-background-dark bg-primary animate-pulse" />}
            </div>
            <div className="flex flex-1 flex-col min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-black text-sm uppercase tracking-tight text-slate-100 group-hover:text-primary transition-colors">{chat.name}</h3>
                <span className={cn("text-[9px] font-black uppercase tracking-widest", chat.unread > 0 ? "text-primary" : "text-slate-500")}>{chat.time}</span>
              </div>
              <p className={cn("text-xs line-clamp-1 font-medium", chat.unread > 0 ? "text-slate-100" : "text-slate-500")}>{chat.text}</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">
                  <span className="text-[8px] font-black text-primary uppercase tracking-tighter">{chat.item}</span>
                </div>
              </div>
            </div>
            {chat.unread > 0 && (
              <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(16,183,127,0.5)]">
                <span className="text-[10px] font-black text-black">{chat.unread}</span>
              </div>
            )}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                deleteChat(chat.id);
              }}
              className="p-2 text-red-500/50 hover:text-red-500"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [screen, setScreen] = useState<Screen>('login');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);
  const [isPremium, setIsPremium] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [activeChatId, setActiveChatId] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<Ad[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Александр Тверской',
    username: 'alex_tver',
    avatar: 'https://picsum.photos/seed/avatar/200/200',
    phone: '+7 (900) 123-45-67',
    email: 'alex@tvermarket.ru',
    location: 'Тверской район, Москва',
    role: 'admin',
    stats: {
      views: 1240,
      favorites: 432,
      activeAds: 15
    }
  });
  const [chats, setChats] = useState<Chat[]>(() => {
    const saved = localStorage.getItem('tver_market_chats');
    if (saved) return JSON.parse(saved);
    return [
      { 
        id: 999, 
        name: 'Техподдержка', 
        text: 'Здравствуйте! Чем мы можем вам помочь?', 
        time: '10:00', 
        unread: 1, 
        item: 'Техподдержка', 
        messages: [
          { text: 'Здравствуйте! Чем мы можем вам помочь?', time: '10:00', isMe: false }
        ] 
      },
      { 
        id: 0, 
        name: 'Александр', 
        text: 'Здравствуйте! Какая окончательная цена на iPhone 15 Pro?', 
        time: '14:30', 
        unread: 2, 
        item: 'iPhone 15 Pro Max 256GB', 
        messages: [
          { text: 'Здравствуйте! Какая окончательная цена на iPhone 15 Pro?', time: '14:30', isMe: false }
        ] 
      },
      { 
        id: 1, 
        name: 'Мария', 
        text: 'Да, часы еще в наличии. Могу отправить сегодня через СДЭК.', 
        time: 'Вчера', 
        unread: 0, 
        item: 'Apple Watch Series 9', 
        messages: [
          { text: 'Да, часы еще в наличии. Могу отправить сегодня через СДЭК.', time: 'Вчера', isMe: false }
        ] 
      },
      { 
        id: 2, 
        name: 'Дмитрий', 
        text: 'Спасибо за покупку! Пожалуйста, оставьте отзыв.', 
        time: '12 Окт', 
        unread: 0, 
        item: 'Диски R18 Vossen', 
        messages: [
          { text: 'Спасибо за покупку! Пожалуйста, оставьте отзыв.', time: '12 Окт', isMe: false }
        ] 
      },
    ];
  });

  React.useEffect(() => {
    localStorage.setItem('tver_market_chats', JSON.stringify(chats));
  }, [chats]);

  const showToast = (message: string) => setToast(message);

  const toggleFavorite = (ad: Ad) => {
    const isFav = favorites.some(f => f.id === ad.id);
    if (isFav) {
      setFavorites(favorites.filter(f => f.id !== ad.id));
      showToast('Удалено из избранного');
    } else {
      setFavorites([...favorites, ad]);
      showToast('Добавлено в избранное');
    }
  };

  const startChat = (name: string, item: string) => {
    const existingChat = chats.find(c => c.name === name && c.item === item);
    if (existingChat) {
      setActiveChatId(existingChat.id);
    } else {
      const newId = Date.now();
      const newChat: Chat = {
        id: newId,
        name,
        text: 'Начните общение...',
        time: 'Только что',
        unread: 0,
        item,
        messages: []
      };
      setChats([newChat, ...chats]);
      setActiveChatId(newId);
    }
    setScreen('chats');
  };

  const handleLogout = () => {
    setIsPremium(false);
    setScreen('login');
    showToast('Вы вышли из аккаунта');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'home': return <HomeScreen setScreen={setScreen} isPremium={isPremium} />;
      case 'registration': return <RegistrationScreen setScreen={setScreen} showToast={showToast} setUserProfile={setUserProfile} />;
      case 'login': return <LoginScreen setScreen={setScreen} showToast={showToast} setUserProfile={setUserProfile} />;
      case 'profile': return (
        <ProfileScreen 
          setScreen={setScreen} 
          isPremium={isPremium} 
          userProfile={userProfile}
          onLogout={handleLogout}
        />
      );
      case 'favorites': return (
        <FavoritesScreen 
          setScreen={setScreen} 
          favorites={favorites} 
          toggleFavorite={toggleFavorite} 
        />
      );
      case 'chats': return (
        <ChatsScreen 
          setScreen={setScreen} 
          chats={chats} 
          setChats={setChats} 
          activeChat={activeChatId} 
          setActiveChat={setActiveChatId} 
          userProfile={userProfile}
        />
      );
      case 'ad_details': return (
        <AdDetailsScreen 
          setScreen={setScreen} 
          showToast={showToast} 
          startChat={startChat} 
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      );
      case 'settings': return (
        <SettingsScreen 
          setScreen={setScreen} 
          userProfile={userProfile}
          setUserProfile={setUserProfile}
          showToast={showToast}
          onLogout={handleLogout}
        />
      );
      case 'premium': return <PremiumScreen setScreen={setScreen} />;
      case 'payment_method': return <PaymentMethodScreen setScreen={setScreen} />;
      case 'my_ads': return <MyAdsScreen setScreen={setScreen} />;
      case 'all_ads': return <AllAdsScreen setScreen={setScreen} />;
      case 'urgent_ads': return <UrgentAdsScreen setScreen={setScreen} />;
      case 'seller_profile': return <SellerProfileScreen setScreen={setScreen} startChat={startChat} />;
      case 'payment_success': return <PaymentSuccessScreen setScreen={setScreen} />;
      case 'add_ad': return <AddAdScreen setScreen={setScreen} showToast={showToast} />;
      case 'referral': return <ReferralScreen setScreen={setScreen} showToast={showToast} onClaimBonus={() => setIsPremium(true)} />;
      case 'admin_panel': return <AdminPanelScreen setScreen={setScreen} chats={chats} setChats={setChats} showToast={showToast} />;
      case 'support': 
        setActiveChatId(999);
        setScreen('chats');
        return null;
      case 'payment':
        // Simulating payment process
        setTimeout(() => {
          setIsPremium(true);
          setScreen('payment_success');
        }, 1500);
        return (
          <div className="flex flex-col min-h-screen items-center justify-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-slate-400 font-medium">Обработка платежа...</p>
          </div>
        );
      default: return <HomeScreen setScreen={setScreen} isPremium={isPremium} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-slate-100 font-sans selection:bg-primary selection:text-black relative overflow-hidden">
      <AnimatePresence>
        {isLoading && <CyberLoading />}
      </AnimatePresence>

      <CyberBackground />
      <CyberHUD />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="relative z-10"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      
      {!['login', 'registration', 'password_recovery', 'ad_details'].includes(screen) && (
        <BottomNav current={screen} setScreen={setScreen} />
      )}

      <AnimatePresence>
        {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
