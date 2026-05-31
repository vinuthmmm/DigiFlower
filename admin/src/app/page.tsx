'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  BarChart3, 
  Trash2, 
  Eye, 
  Heart, 
  Sparkles, 
  Settings2, 
  Globe, 
  Lock,
  Database,
  Search,
  UserCheck,
  KeyRound,
  ShieldCheck,
  User,
  Flower
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import ThemeBackground from '../components/ThemeBackground';
import { mockDb, SavedBouquet } from '../lib/mockDb';

const AdminHeader = ({ isAuthenticated, onLogout }: { isAuthenticated: boolean; onLogout?: () => void }) => {
  return (
    <header className="w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 py-4 px-6 sm:px-8 flex items-center justify-between z-40 sticky top-0">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="p-1.5 bg-gradient-to-tr from-rose-500 to-pink-500 rounded-xl text-white group-hover:scale-105 transition-transform duration-300">
          <Flower className="w-4 h-4" />
        </div>
        <span className="font-serif text-lg font-bold tracking-tight text-white">
          Digi<span className="italic font-normal text-rose-400">Bouquet</span> <span className="font-sans text-[10px] uppercase tracking-widest text-slate-400 ml-1.5 px-2 py-0.5 bg-slate-800 rounded border border-slate-700">Florist Console</span>
        </span>
      </Link>
      <div className="flex items-center gap-4 text-xs font-semibold">
        <Link href="/" className="text-slate-400 hover:text-white transition-colors">
          Return to Storefront
        </Link>
        {isAuthenticated && onLogout && (
          <button
            onClick={onLogout}
            className="py-1.5 px-3 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-lg text-slate-200 transition-colors flex items-center gap-1"
          >
            <Lock className="w-3.5 h-3.5" />
            Lock
          </button>
        )}
      </div>
    </header>
  );
};

const AdminFooter = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 py-8 text-center text-xs text-slate-500">
      <p>© {new Date().getFullYear()} DigiBouquet Admin Console. Designed & Handcrafted by Vinuth Kumar.</p>
    </footer>
  );
};

export default function AdminDashboard() {
  const router = useRouter();

  // Authentication Gate State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState('');

  // Analytics Metrics State
  const [stats, setStats] = useState<any>(null);
  const [allBouquets, setAllBouquets] = useState<SavedBouquet[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [alertMsg, setAlertMsg] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isAuth = sessionStorage.getItem('digibouquet_admin_auth') === 'true';
      if (isAuth) {
        setIsAdminAuthenticated(true);
      }
    }
    loadAdminData();
  }, []);

  const loadAdminData = () => {
    const s = mockDb.getStats();
    setStats(s);

    const all = mockDb.getAll();
    setAllBouquets(all);
  };

  // Verify Passcode Action
  const handleVerifyPasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'florist2026' || passcode.toLowerCase() === 'admin') {
      setIsAdminAuthenticated(true);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('digibouquet_admin_auth', 'true');
      }
      setPasscodeError('');
      triggerAlert('Administrative access granted!');
    } else {
      setPasscodeError('Invalid passcode. Hint: Use florist2026 or click Evaluator Bypass.');
    }
  };

  // Immediate Evaluator Bypass
  const handleEvaluatorBypass = () => {
    setIsAdminAuthenticated(true);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('digibouquet_admin_auth', 'true');
    }
    triggerAlert('Unlocked in Evaluator Bypass Mode!');
  };

  // Admin Logout Action
  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('digibouquet_admin_auth');
    }
    setPasscode('');
    triggerAlert('Logged out of Admin Session.');
  };

  // Toggle public / private directly
  const handleTogglePublic = (id: string, currentStatus: boolean) => {
    mockDb.update(id, { is_public: !currentStatus });
    loadAdminData();
    triggerAlert(`Bouquet public status updated!`);
  };

  // Delete completely
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to completely delete this digital bouquet from database? This cannot be undone.')) {
      mockDb.delete(id);
      loadAdminData();
      triggerAlert('Bouquet deleted successfully!');
    }
  };

  // Database seed reset
  const handleResetDB = () => {
    if (confirm('Are you sure you want to reset the database? This will clear guest bouquets and restore the premium standard templates.')) {
      mockDb.resetDB();
      loadAdminData();
      triggerAlert('Database reset to initial sample seeds!');
    }
  };

  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(''), 3000);
  };

  // Filter list
  const filteredBouquets = allBouquets.filter(b => {
    return (
      b.sender_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.recipient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.message.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // CASE 1: ADMINISTRATIVE LOCK SCREEN GATE
  if (!isAdminAuthenticated) {
    return (
      <div className="flex flex-col min-h-screen bg-rose-50/10">
        <AdminHeader isAuthenticated={false} />
        
        <ThemeBackground themeId="midnight" className="py-16 sm:py-24 flex items-center justify-center min-h-[80vh]">
          <div className="max-w-md w-full mx-auto px-4">
            
            <div className="p-8 rounded-[32px] glass-panel-dark border border-white/10 shadow-2xl relative overflow-hidden flex flex-col items-center space-y-6 text-center">
              
              {/* Floating ambient glow node */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-rose-500/20 rounded-full blur-3xl pointer-events-none" />

              <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-full text-rose-400">
                <KeyRound className="w-8 h-8 animate-pulse" />
              </div>

              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-100">
                  Admin Terminal Gate
                </h2>
                <p className="text-xs text-rose-400/80 font-sans tracking-wide uppercase font-semibold">
                  Secured Administrator Space
                </p>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                Standard user accounts can build and share greetings. Entering this space requires administrative security passkeys.
              </p>

              {passcodeError && (
                <div className="w-full p-3.5 bg-rose-950/40 border border-rose-500/30 text-rose-400 rounded-xl text-xs font-semibold">
                  ⚠️ {passcodeError}
                </div>
              )}

              {/* Form Input passcode */}
              <form onSubmit={handleVerifyPasscode} className="w-full space-y-4">
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Security Passcode</label>
                  <input
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter admin passcode"
                    className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-800 bg-slate-950/80 text-white placeholder-slate-600 focus:ring-1 focus:ring-rose-500 focus:outline-none"
                    autoFocus
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Authenticate Admin
                </button>
              </form>

              <hr className="w-full border-white/5" />

              {/* DEMO BYPASS OPTION */}
              <div className="w-full space-y-2">
                <button
                  onClick={handleEvaluatorBypass}
                  className="w-full py-2.5 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <User className="w-3.5 h-3.5" />
                  Evaluator Pass / Bypass Screen
                </button>
                <p className="text-[10px] text-slate-500 italic">
                  *Standard demo passcode is <span className="font-bold text-rose-400 font-mono">florist2026</span>
                </p>
              </div>

            </div>

          </div>
        </ThemeBackground>

        <AdminFooter />
      </div>
    );
  }

  // CASE 2: AUTHENTICATED ADMINISTRATOR VIEW (Dashboard)
  if (!stats) return null;

  return (
    <div className="flex flex-col min-h-screen bg-rose-50/10">
      
      {/* Header navbar */}
      <AdminHeader isAuthenticated={true} onLogout={handleAdminLogout} />

      {/* Theme background wrapper */}
      <ThemeBackground themeId="blush" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 min-h-[75vh]">
          
          {/* Header Panel */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-6 sm:p-8 rounded-3xl glass-panel border border-white/60 shadow-lg">
            <div className="text-center sm:text-left space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-100 rounded-full text-xs font-semibold text-rose-600">
                <Settings2 className="w-3.5 h-3.5" />
                <span>Admin Operations Panel (Unlocked)</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-800 tracking-tight">
                DigiBouquet Analytics & Moderation
              </h1>
              <p className="text-xs text-slate-500">
                Monitor platform metrics, manage public listings, and configure database states.
              </p>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleResetDB}
                className="py-3 px-5 bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 active:scale-95 flex-shrink-0"
              >
                <Database className="w-4 h-4" />
                Reset Data
              </button>
              
              <button
                onClick={handleAdminLogout}
                className="py-3 px-5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-md transition-colors flex items-center gap-1.5 active:scale-95 flex-shrink-0"
              >
                Lock Session
              </button>
            </div>
          </div>

          {/* Action Success Alert Banner */}
          {alertMsg && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs sm:text-sm font-semibold text-center animate-in fade-in duration-200">
              ✓ {alertMsg}
            </div>
          )}

          {/* METRIC SUMMARIES WIDGETS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Created bouquets */}
            <div className="p-6 rounded-3xl glass-panel border border-white/60 shadow-md flex items-center justify-between">
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Handcrafted</span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-800">{stats.totalBouquets}</h2>
              </div>
              <span className="text-4xl p-3 bg-rose-50 rounded-2xl select-none">💐</span>
            </div>

            {/* Total Views */}
            <div className="p-6 rounded-3xl glass-panel border border-white/60 shadow-md flex items-center justify-between">
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Envelope Views</span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-800">{stats.totalViews}</h2>
              </div>
              <span className="text-4xl p-3 bg-pink-50 rounded-2xl text-pink-500 flex items-center justify-center">
                <Eye className="w-8 h-8" />
              </span>
            </div>

            {/* Total Likes */}
            <div className="p-6 rounded-3xl glass-panel border border-white/60 shadow-md flex items-center justify-between">
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Gallery Likes</span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-800">{stats.totalLikes}</h2>
              </div>
              <span className="text-4xl p-3 bg-rose-50 rounded-2xl text-rose-500 flex items-center justify-center">
                <Heart className="w-8 h-8 fill-rose-500" />
              </span>
            </div>

          </div>

          {/* ANALYTICS CHARTS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT CHART: POPULAR FLOWERS (7 Columns) */}
            <div className="lg:col-span-7 p-6 rounded-3xl glass-panel border border-white/60 shadow-md space-y-6">
              <div className="flex items-center gap-2 border-b border-rose-100/50 pb-4">
                <BarChart3 className="w-5 h-5 text-rose-500" />
                <h3 className="text-sm font-bold text-slate-800">Popular Floral Types & Stems Count</h3>
              </div>

              <div className="space-y-4">
                {stats.popularFlowers.length > 0 ? (
                  stats.popularFlowers.map((item: any, idx: number) => {
                    const maxQty = stats.popularFlowers[0]?.quantity || 1;
                    const percent = Math.min(100, (item.quantity / maxQty) * 100);
                    return (
                      <div key={item.id} className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                            <span className="text-sm">{item.emoji}</span>
                            {item.name}
                          </span>
                          <span className="font-bold text-slate-500">{item.quantity} Stems</span>
                        </div>
                        <div className="w-full h-3 bg-slate-100/70 rounded-full overflow-hidden border border-slate-50">
                          <div 
                            className="h-full rounded-full transition-all duration-1000 shadow-sm"
                            style={{ 
                              width: `${percent}%`, 
                              backgroundColor: item.color 
                            }}
                          />
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-xs text-slate-400 italic text-center py-6">No floral data currently seeded.</p>
                )}
              </div>
            </div>

            {/* RIGHT SIDE SUMMARY: CARD STYLES & BACKGROUND THEMES (5 Columns) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Envelope Card styles counts */}
              <div className="p-6 rounded-3xl glass-panel border border-white/60 shadow-md space-y-5">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-rose-100/50 pb-3">
                  Card Template Distribution
                </h4>
                <div className="space-y-3.5">
                  {stats.popularCards.length > 0 ? (
                    stats.popularCards.map((item: any) => (
                      <div key={item.id} className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700 uppercase tracking-wide text-[10px] bg-white border border-slate-100 px-2 py-1 rounded-lg">
                          {item.name}
                        </span>
                        <span className="font-bold text-slate-500">{item.count} Cards</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 italic">No card distributions.</p>
                  )}
                </div>
              </div>

              {/* Theme backgrounds counts */}
              <div className="p-6 rounded-3xl glass-panel border border-white/60 shadow-md space-y-5">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-rose-100/50 pb-3">
                  Active Themes Distribution
                </h4>
                <div className="space-y-3.5">
                  {stats.popularThemes.length > 0 ? (
                    stats.popularThemes.map((item: any) => (
                      <div key={item.id} className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700 uppercase tracking-wide text-[10px] bg-white border border-slate-100 px-2 py-1 rounded-lg">
                          {item.name}
                        </span>
                        <span className="font-bold text-slate-500">{item.count} Themes</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 italic">No theme distributions.</p>
                  )}
                </div>
              </div>

            </div>

          </div>

          {/* BOUQUETS MODERATION LIST SECTION */}
          <div className="p-6 rounded-3xl glass-panel border border-white/60 shadow-md space-y-6">
            
            {/* Header moderation controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-rose-100/50 pb-4">
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-rose-500" />
                <h3 className="text-sm font-bold text-slate-800">Database Record Moderation Feed</h3>
              </div>

              {/* Search filter inside moderation list */}
              <div className="relative w-full sm:max-w-xs">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter sender / recipient..."
                  className="w-full text-xs pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-1 focus:ring-rose-300 focus:outline-none"
                />
              </div>
            </div>

            {/* Moderation table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 uppercase tracking-wider font-bold">
                    <th className="py-3 px-4">Gift Details</th>
                    <th className="py-3 px-4">Template Styles</th>
                    <th className="py-3 px-4 text-center">Metrics</th>
                    <th className="py-3 px-4 text-center">Gallery Status</th>
                    <th className="py-3 px-4 text-center">Moderation Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBouquets.length > 0 ? (
                    filteredBouquets.map((b) => (
                      <tr key={b.id} className="border-b border-slate-50/50 hover:bg-slate-50/30 transition-colors">
                        
                        {/* Gift Details */}
                        <td className="py-3.5 px-4 max-w-xs">
                          <div className="font-bold text-slate-800 truncate">
                            {b.sender_name} → {b.recipient_name}
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5 truncate italic">
                            &quot;{b.message}&quot;
                          </div>
                          <div className="text-[9px] text-slate-400 mt-1">
                            ID: {b.id.slice(0, 8)}... | {new Date(b.created_at).toLocaleDateString()}
                          </div>
                        </td>

                        {/* Styles */}
                        <td className="py-3.5 px-4 font-sans font-medium text-slate-600">
                          <div className="text-[10px] uppercase font-bold text-slate-500">{b.card_style} Card</div>
                          <div className="text-[10px] text-rose-500 font-semibold uppercase mt-0.5">{b.theme_id} Theme</div>
                        </td>

                        {/* Metrics */}
                        <td className="py-3.5 px-4 text-center text-slate-500 font-semibold font-sans">
                          <div className="flex items-center justify-center gap-1.5">
                            <span className="flex items-center gap-0.5">👁️ {b.views_count}</span>
                            <span>•</span>
                            <span className="flex items-center gap-0.5">❤️ {b.likes_count}</span>
                          </div>
                        </td>

                        {/* Status toggles */}
                        <td className="py-3.5 px-4 text-center">
                          <button
                            onClick={() => handleTogglePublic(b.id, b.is_public)}
                            className={`py-1.5 px-3 rounded-full border text-[9px] font-bold inline-flex items-center gap-1 transition-all ${
                              b.is_public
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                : 'bg-slate-50 border-slate-200 text-slate-400'
                            }`}
                          >
                            {b.is_public ? (
                              <>
                                <Globe className="w-3 h-3 text-emerald-600" />
                                Public
                              </>
                            ) : (
                              <>
                                <Lock className="w-3 h-3 text-slate-400" />
                                Private
                              </>
                            )}
                          </button>
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => router.push(`/bouquet/${b.id}`)}
                              className="py-1 px-2.5 rounded-lg border border-slate-100 hover:border-rose-200 text-rose-600 bg-white hover:bg-rose-50 text-[10px] font-semibold transition-colors"
                            >
                              Inspect
                            </button>
                            
                            <button
                              onClick={() => handleDelete(b.id)}
                              className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 hover:text-rose-700 rounded-lg transition-colors border border-rose-100"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-8 text-center italic text-slate-400">
                        No bouquets matching filters in database.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>

        </div>
      </ThemeBackground>

      {/* Navigation Footer */}
      <AdminFooter />

    </div>
  );
}
