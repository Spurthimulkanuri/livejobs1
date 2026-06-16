import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  LayoutDashboard, 
  Bookmark, 
  BarChart2, 
  Settings, 
  Calendar, 
  ChevronDown, 
  Zap, 
  Activity, 
  Briefcase, 
  Shield, 
  MapPin, 
  CheckCircle2,
  Cpu,
  Monitor,
  Database,
  Cloud,
  Lock
} from 'lucide-react';

const CATEGORIES = [
  { id: 'ai_ml', label: 'AI / ML', icon: <Cpu size={16} /> },
  { id: 'fullstack', label: 'Full Stack', icon: <Monitor size={16} /> },
  { id: 'datascience', label: 'Data Science', icon: <Database size={16} /> },
  { id: 'cloudcomputing', label: 'Cloud Computing', icon: <Cloud size={16} /> },
  { id: 'cybersecurity', label: 'Cybersecurity', icon: <Lock size={16} /> }
];

export default function App() {
  const [selectedDomain, setSelectedDomain] = useState('ai_ml');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`http://localhost:5000/api/jobs?domain=${selectedDomain}`);
        if (Array.isArray(response.data)) {
          setJobs(response.data);
        } else {
          setJobs([]);
          setError("Invalid response format received from server.");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.response?.data?.error || err.message || "Could not fetch job openings.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [selectedDomain]);

  return (
    <div className="flex w-full min-h-screen bg-[#F3F4F6] text-[#111317] font-sans">
      
      {/* 2. Left Sidebar (Dark Neo-Brutalism) */}
      <aside className="w-[250px] h-screen sticky top-0 bg-[#111317] border-r border-white/5 p-6 flex flex-col">
        {/* Logo Area */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-500 rounded-[8px] flex items-center justify-center text-white font-black text-lg">
            LJ
          </div>
          <h1 className="text-white text-[18px] font-extrabold tracking-tight">LiveJobs Pro</h1>
        </div>

        {/* Navigation Menu */}
        <nav className="flex flex-col gap-1.5">
          <button className="flex items-center gap-3 px-4 py-[11px] rounded-xl text-[13.5px] font-semibold bg-white text-[#111317] shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-all">
            <LayoutDashboard size={18} />
            <span className="flex-1 text-left">Dashboard</span>
            <span className="bg-[#C4F135] text-[#111317] text-[10px] font-bold px-[7px] py-[2px] rounded-md tracking-wider">LIVE</span>
          </button>
          
          <button className="flex items-center gap-3 px-4 py-[11px] rounded-xl text-[13.5px] font-semibold text-[#9CA3AF] bg-transparent hover:bg-white/5 hover:text-[#F3F4F6] transition-all">
            <Bookmark size={18} />
            <span className="flex-1 text-left">Saved Jobs</span>
          </button>
          
          <button className="flex items-center gap-3 px-4 py-[11px] rounded-xl text-[13.5px] font-semibold text-[#9CA3AF] bg-transparent hover:bg-white/5 hover:text-[#F3F4F6] transition-all">
            <BarChart2 size={18} />
            <span className="flex-1 text-left">Analytics</span>
          </button>

          <button className="flex items-center gap-3 px-4 py-[11px] rounded-xl text-[13.5px] font-semibold text-[#9CA3AF] bg-transparent hover:bg-white/5 hover:text-[#F3F4F6] transition-all">
            <Settings size={18} />
            <span className="flex-1 text-left">Settings</span>
          </button>
        </nav>

        {/* Pro Upgrade Banner */}
        <div className="mt-auto bg-[#C4F135] p-4 rounded-2xl flex flex-col gap-2">
          <h3 className="text-[13.5px] font-extrabold text-[#111317] uppercase tracking-tight">UPGRADE TO PRO</h3>
          <p className="text-[#111317]/70 text-[11px] font-medium leading-tight mb-1">
            Get unlimited AI resume reviews and priority job alerts.
          </p>
          <button className="bg-[#111317] text-[#C4F135] text-[12px] font-bold py-2 rounded-lg hover:opacity-90 transition-opacity">
            Upgrade Now
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative pb-20">
        
        {/* 8. Data Fetching / Loader Overlay */}
        {loading && (
          <div className="fixed top-0 left-[250px] right-0 bottom-0 bg-white/40 backdrop-blur-[4px] z-[9999] flex flex-col items-center justify-center">
            <div className="w-[50px] h-[50px] border-4 border-[#7C3AED]/20 border-t-[#7C3AED] rounded-full animate-spin mb-4"></div>
            <p className="text-[#111317] font-bold text-sm">Aggregating live jobs...</p>
          </div>
        )}

        {/* 3. Top Header & Glass Action Buttons */}
        <header className="flex justify-between items-end px-8 pt-6">
          <div>
            <h2 className="text-[28px] font-black tracking-[-0.03em] text-[#111317] leading-tight">Jobs Dashboard</h2>
            <p className="text-[13px] text-[#6B7280] font-medium mt-1">Take control of your job search today!</p>
          </div>
          
          <div className="flex gap-2.5">
            <button className="flex items-center gap-2 bg-white border border-black/5 rounded-[10px] px-[14px] py-[8px] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:-translate-y-[1px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-all text-[13px] font-semibold text-[#111317]">
              <Calendar size={16} className="text-[#6B7280]" />
              15 June, 2026
            </button>
            <button className="flex items-center gap-2 bg-white border border-black/5 rounded-[10px] px-[14px] py-[8px] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:-translate-y-[1px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-all text-[13px] font-semibold text-[#111317]">
              Today
              <ChevronDown size={16} className="text-[#6B7280]" />
            </button>
          </div>
        </header>

        {/* 4. Domain Navigation Pills */}
        <section className="px-8 pt-5 overflow-x-auto no-scrollbar">
          <div className="inline-flex gap-3 p-2 bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-black/5">
            {CATEGORIES.map((cat) => {
              const isActive = selectedDomain === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedDomain(cat.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 text-[14px] font-bold rounded-xl transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#7C3AED]/10 border border-[#7C3AED] text-[#7C3AED] shadow-[0_4px_12px_rgba(124,58,237,0.15)]'
                      : 'bg-transparent border border-transparent text-[#6B7280] hover:bg-black/5 hover:text-[#111317]'
                  }`}
                >
                  {cat.icon}
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* 5. KPI Metrics Row */}
        <section className="flex flex-col md:flex-row gap-4 px-8 pt-5">
          {/* Card 1: Active Roles */}
          <div className="flex-1 bg-white rounded-[20px] p-6 relative overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#60A5FA]/30" style={{ background: 'linear-gradient(180deg, #fff 0%, rgba(96,165,250,0.05) 100%)' }}>
            <div className="absolute top-6 right-6 w-12 h-12 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.08)] bg-white flex items-center justify-center">
              <Zap className="text-[#3B82F6]" size={24} />
            </div>
            <h4 className="text-[12px] font-extrabold uppercase text-[#6B7280] tracking-wider mb-2">Active Roles</h4>
            <div className="text-[48px] font-black text-[#3B82F6] leading-none mb-2">4</div>
            <p className="text-[12px] font-semibold text-[#10B981]">↑ 12% <span className="text-[#6B7280] font-medium">vs last week</span></p>
            
            {/* Sparkline Mock */}
            <div className="absolute bottom-5 right-5 w-24 h-10">
              <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                <path d="M0,30 Q20,30 30,20 T60,15 T90,5" fill="none" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
                <circle cx="90" cy="5" r="4" fill="#3B82F6" className="shadow-lg" />
              </svg>
            </div>
          </div>

          {/* Card 2: Saved Openings */}
          <div className="flex-1 bg-white rounded-[20px] p-6 relative overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#FB923C]/30" style={{ background: 'linear-gradient(180deg, #fff 0%, rgba(251,146,60,0.05) 100%)' }}>
            <div className="absolute top-6 right-6 w-12 h-12 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.08)] bg-white flex items-center justify-center">
              <Bookmark className="text-[#F97316]" size={24} />
            </div>
            <h4 className="text-[12px] font-extrabold uppercase text-[#6B7280] tracking-wider mb-2">Saved Openings</h4>
            <div className="text-[48px] font-black text-[#F97316] leading-none mb-2">1</div>
            <p className="text-[12px] font-semibold text-[#6B7280]">Saved for later review</p>
          </div>

          {/* Card 3: Wellness Match Index */}
          <div className="flex-1 bg-white rounded-[20px] p-6 relative overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#34D399]/30" style={{ background: 'linear-gradient(180deg, #fff 0%, rgba(52,211,153,0.05) 100%)' }}>
            <div className="absolute top-6 right-6 w-12 h-12 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.08)] bg-white flex items-center justify-center">
              <Activity className="text-[#10B981]" size={24} />
            </div>
            <h4 className="text-[12px] font-extrabold uppercase text-[#6B7280] tracking-wider mb-2">Wellness Match</h4>
            <div className="text-[48px] font-black text-[#10B981] leading-none mb-2">92%</div>
            <p className="text-[12px] font-semibold text-[#6B7280]">Based on your preferences</p>
            
            {/* Dot Matrix Decorator */}
            <div className="absolute bottom-5 right-5 grid grid-cols-5 gap-1">
              {[...Array(25)].map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full ${i % 3 === 0 || i % 7 === 0 ? 'bg-[#10B981]' : 'bg-[#30D158]/15'}`} />
              ))}
            </div>
          </div>
        </section>

        {/* 6. Job Statistics Overview */}
        <section className="px-8 pt-5">
          <div className="rounded-[24px] p-8 border border-[#7C3AED]/20 shadow-[0_12px_40px_rgba(124,58,237,0.08)]" style={{ background: 'linear-gradient(180deg, #ffffff 0%, rgba(124, 58, 237, 0.03) 100%)' }}>
            
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[13px] font-extrabold uppercase text-[#7C3AED] tracking-wider">Job Statistics Overview</h3>
              <button className="flex items-center gap-1.5 bg-white border border-black/5 rounded-lg px-3 py-1.5 shadow-sm text-[12px] font-bold text-[#111317]">
                Monthly <ChevronDown size={14} className="text-[#6B7280]" />
              </button>
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="bg-white rounded-xl py-4 px-5 shadow-sm border border-black/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-[#10B981] flex items-center justify-center">
                  <Briefcase className="text-white" size={20} />
                </div>
                <span className="text-[14px] font-bold text-[#111317]">2.6k Aggregated Jobs</span>
              </div>
              <div className="bg-white rounded-xl py-4 px-5 shadow-sm border border-black/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-[#8B5CF6] flex items-center justify-center">
                  <Shield className="text-white" size={20} />
                </div>
                <span className="text-[14px] font-bold text-[#111317]">1.2k Verified Posts</span>
              </div>
              <div className="bg-white rounded-xl py-4 px-5 shadow-sm border border-black/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-[#3B82F6] flex items-center justify-center">
                  <Bookmark className="text-white" size={20} />
                </div>
                <span className="text-[14px] font-bold text-[#111317]">500 Saved Reviews</span>
              </div>
            </div>

            {/* Stacked Bar Chart */}
            <div className="relative h-[200px] flex items-end justify-between px-2 w-full max-w-3xl">
              {/* Grid Lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none z-0">
                <div className="border-t border-dashed border-black/10 w-full h-0"></div>
                <div className="border-t border-dashed border-black/10 w-full h-0"></div>
                <div className="border-t border-dashed border-black/10 w-full h-0"></div>
                <div className="border-t border-dashed border-black/10 w-full h-0"></div>
              </div>

              {/* Bar Columns */}
              {['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, idx) => {
                // Generate some pseudo-random heights for visual effect based on index
                const h1 = 20 + (idx * 5) % 30;
                const h2 = 30 + (idx * 12) % 40;
                const h3 = 40 + (idx * 7) % 50;

                return (
                  <div key={month} className="relative z-10 flex flex-col items-center gap-2 group">
                    <div className="flex flex-col justify-end gap-1 h-full w-[40px]">
                      <div className="w-full rounded-md transition-all group-hover:brightness-110" style={{ height: `${h1}px`, background: 'linear-gradient(180deg, #84CC16 0%, #65A30D 100%)' }}></div>
                      <div className="w-full rounded-md transition-all group-hover:brightness-110" style={{ height: `${h2}px`, background: 'linear-gradient(180deg, #A855F7 0%, #7E22CE 100%)' }}></div>
                      <div className="w-full rounded-md transition-all group-hover:brightness-110" style={{ height: `${h3}px`, background: 'linear-gradient(180deg, #60A5FA 0%, #2563EB 100%)' }}></div>
                    </div>
                    <span className="text-[12px] font-semibold text-[#6B7280]">{month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. The Job Listing Grid */}
        <section className="px-8 pt-8 pb-12">
          {!loading && error && (
            <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 mb-6 font-semibold">
              {error}
            </div>
          )}

          {!loading && !error && jobs.length === 0 && (
            <div className="bg-white p-12 rounded-2xl text-center shadow-sm border border-black/5">
              <h3 className="text-xl font-bold text-[#111317]">No Verified Postings</h3>
              <p className="text-[#6B7280] mt-2">Currently no active postings for this domain passed our filters.</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-4">
            {jobs.map((job) => (
              <div 
                key={job.id}
                className="bg-white rounded-[20px] p-6 relative shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-black/5 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top Header Area */}
                <div className="relative mb-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-1.5 flex items-center justify-center mt-[-12px] shrink-0 border border-black/5">
                      <img 
                        src={job.logo} 
                        alt={`${job.company} logo`}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://cdn-icons-png.flaticon.com/512/2930/2930225.png';
                        }}
                        className="w-full h-full object-contain rounded-md"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[13.5px] font-bold text-[#4B5563] truncate max-w-[120px]">{job.company}</span>
                        <div className="bg-[#10B981]/10 text-[#10B981] flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide">
                          <CheckCircle2 size={10} /> Verified
                        </div>
                      </div>
                      <h3 className="text-[18px] font-extrabold text-[#111317] leading-[1.3] mt-1 line-clamp-2">{job.title}</h3>
                    </div>
                  </div>

                  <button className="absolute top-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:bg-gray-50 transition-colors border border-black/5 text-[#6B7280] hover:text-[#111317]">
                    <Bookmark size={15} />
                  </button>
                </div>

                {/* Job Info */}
                <div className="mb-5">
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#6B7280] mb-3">
                    <MapPin size={14} className="text-[#9CA3AF]" />
                    <span className="truncate">{job.location}</span>
                  </div>
                  <p className="text-[13px] text-[#4B5563] leading-[1.5] line-clamp-3 mb-4">
                    Join {job.company} as a {job.title} and work on cutting edge projects in the {selectedDomain} space. We're looking for passionate individuals ready to make an impact.
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#F97316]/10 text-[#F97316] px-[10px] py-[4px] rounded-lg text-[11px] font-bold">Full-time</span>
                    <span className="bg-[#3B82F6]/10 text-[#3B82F6] px-[10px] py-[4px] rounded-lg text-[11px] font-bold">Mid-Senior</span>
                    <span className="bg-[#8B5CF6]/10 text-[#8B5CF6] px-[10px] py-[4px] rounded-lg text-[11px] font-bold">{job.publisher}</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-dashed border-black/10 pt-4 mt-auto">
                  <span className="text-[11.5px] font-semibold text-[#9CA3AF]">
                    Posted {job.postedAt === 'Recent' ? '2 days ago' : job.postedAt}
                  </span>
                  
                  <a
                    href={job.applyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[linear-gradient(135deg,#60A5FA,#D8B4FE)] text-[#000] text-[13px] font-extrabold px-[18px] py-[10px] rounded-xl hover:shadow-[0_4px_14px_rgba(216,180,254,0.4)] transition-all flex items-center gap-1"
                  >
                    Apply <span className="text-[15px] leading-none mb-[1px]">→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
