
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Search, 
  Code2, 
  GraduationCap, 
  Award, 
  FileText, 
  Building2,
  Menu,
  X,
  LogOut,
  Zap,
  Cpu,
  BrainCircuit,
  Compass,
  ArrowRight,
  Target,
  Users
} from 'lucide-react';
import Dashboard from './views/Dashboard';
import JobPrep from './views/JobPrep';
import JobSearch from './views/JobSearch';
import DSAPractice from './views/DSAPractice';
import CompanyPrep from './views/CompanyPrep';
import EntranceExams from './views/EntranceExams';
import Certifications from './views/Certifications';
import ResumeBuilder from './views/ResumeBuilder';
import ProgrammingAcademy from './views/ProgrammingAcademy';
import QARHub from './views/QARHub';
import VACRHub from './views/VACRHub';
import PlacementHub from './views/PlacementHub';
import BTechGuide from './views/BTechGuide';
import Auth from './views/Auth';
import { ProgressState, User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [progress, setProgress] = useState<ProgressState>(() => {
    const saved = localStorage.getItem('edupath_progress_global');
    return saved ? JSON.parse(saved) : {
      completedRoadmapSteps: [],
      completedDSAProblems: [],
      completedExams: [],
      trackedJobs: [],
      completedAcademyModules: [],
      completedAptitudeTopics: [],
      lastVisited: new Date().toISOString()
    };
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('edupath_session');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`edupath_progress_${user.id}`, JSON.stringify(progress));
      localStorage.setItem('edupath_progress_global', JSON.stringify(progress));
    }
  }, [progress, user]);

  const handleLogin = (u: User) => {
    setUser(u);
    setShowOnboarding(true);
    localStorage.setItem('edupath_session', JSON.stringify(u));
    // Load user specific progress if exists
    const userProgress = localStorage.getItem(`edupath_progress_${u.id}`);
    if (userProgress) setProgress(JSON.parse(userProgress));
  };

  const handleLogout = () => {
    setUser(null);
    setShowOnboarding(false);
    localStorage.removeItem('edupath_session');
  };

  const updateProgress = (newProgress: Partial<ProgressState>) => {
    setProgress(prev => ({ ...prev, ...newProgress }));
  };

  if (!user) return <Auth onLogin={handleLogin} />;

  if (showOnboarding) {
    return (
      <div className="min-h-screen mesh-gradient flex items-center justify-center p-6 animate-in fade-in duration-1000">
        <div className="max-w-3xl w-full glass p-16 rounded-[4rem] text-center shadow-[0_0_100px_rgba(217,70,239,0.2)]">
          <div className="w-24 h-24 bg-fuchsia-600 rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-2xl">
            <Zap className="text-white w-12 h-12 fill-white" />
          </div>
          <h1 className="text-6xl font-black text-white tracking-tighter mb-6 leading-tight">
            Welcome to the <span className="text-fuchsia-500 underline decoration-fuchsia-500/30">Engineering World</span>,<br />
            {user.name.split(' ')[0]}
          </h1>
          <p className="text-slate-400 text-xl font-medium mb-14">Your industrial success blueprint has been initialized for your 4-year journey.</p>
          <button 
            onClick={() => setShowOnboarding(false)} 
            className="group px-16 py-7 bg-white text-slate-900 rounded-[2.5rem] font-black text-2xl shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center mx-auto space-x-4"
          >
            <span>LAUNCH DASHBOARD</span>
            <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'placement-prep', label: 'Placement Prep', icon: Target },
    { id: 'qar-prep', label: 'QAR Preparation', icon: BrainCircuit },
    { id: 'vacr-prep', label: 'VACR Preparation', icon: Users },
    { id: 'dsa-prep', label: 'DSA Practice', icon: Code2 },
    { id: 'programming-prep', label: 'Programming Academy', icon: Cpu },
    { id: 'btech-guide', label: 'Success Blueprint', icon: Compass },
    { id: 'job-prep', label: 'Career Roadmaps', icon: Briefcase },
    { id: 'job-search', label: 'Job Search', icon: Search },
    { id: 'company-prep', label: 'Company Specific', icon: Building2 },
    { id: 'exams', label: 'Entrance Exams', icon: GraduationCap },
    { id: 'certs', label: 'Certifications', icon: Award },
    { id: 'resume', label: 'Resume Building', icon: FileText },
  ];

  return (
    <div className="min-h-screen flex bg-[#020617] text-slate-200">
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-[#0f172a]/80 backdrop-blur-xl border-r border-white/5 transform transition-transform duration-500 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col p-8">
          <div className="flex items-center space-x-3 mb-12">
            <div className="w-10 h-10 bg-fuchsia-600 rounded-xl flex items-center justify-center shadow-lg">
               <Zap className="text-white w-6 h-6 fill-white" />
            </div>
            <span className="text-xl font-black text-white tracking-tighter">Education Path</span>
          </div>
          <nav className="flex-1 space-y-1 overflow-y-auto no-scrollbar pb-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); if (window.innerWidth < 1024) setIsSidebarOpen(false); }}
                className={`w-full flex items-center px-5 py-4 text-left text-[11px] font-black uppercase tracking-widest rounded-2xl transition-all border ${activeTab === item.id ? 'bg-fuchsia-600/10 text-fuchsia-400 border-fuchsia-500/30' : 'text-slate-500 border-transparent hover:text-slate-200 hover:bg-white/5'}`}
              >
                <item.icon className={`w-5 h-5 mr-4 shrink-0 ${activeTab === item.id ? 'text-fuchsia-500' : 'text-slate-600'}`} /> {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-8 pt-8 border-t border-white/5">
            <div className="bg-white/5 p-4 rounded-2xl mb-6 flex items-center space-x-4">
              <div className="w-10 h-10 rounded-xl bg-slate-800 p-0.5"><img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${user?.name}`} className="w-full h-full rounded-lg" /></div>
              <div className="min-w-0">
                <p className="text-xs font-black text-white truncate">{user.name}</p>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{user.department}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="w-full py-4 bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-500/10 transition-all border border-transparent hover:border-rose-500/20">
               Logout Identity
            </button>
          </div>
        </div>
      </aside>
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="px-12 py-6 flex items-center justify-between glass mx-12 mt-6 rounded-[2.5rem] border border-white/10 shrink-0">
           <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-3 bg-white/5 rounded-xl text-slate-400"><Menu className="w-6 h-6" /></button>
           <h1 className="text-2xl font-black text-white tracking-tighter capitalize flex items-center">
             <span className="w-2 h-2 bg-fuchsia-500 rounded-full mr-4 animate-pulse"></span>
             {activeTab.replace('-', ' ')}
           </h1>
           <div className="hidden md:flex items-center space-x-6">
              <div className="flex flex-col items-end">
                 <p className="text-[10px] font-black text-fuchsia-500 uppercase tracking-widest">System Status</p>
                 <p className="text-xs font-bold text-emerald-400">All Modules Online</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-600 to-indigo-600 p-0.5 shadow-xl"><img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${user?.name}`} className="w-full h-full rounded-[14px]" /></div>
           </div>
        </header>
        <div className="flex-1 overflow-y-auto px-12 pb-12 pt-8 custom-scrollbar">
          {activeTab === 'dashboard' && <Dashboard progress={progress} setActiveTab={setActiveTab} />}
          {activeTab === 'placement-prep' && <PlacementHub />}
          {activeTab === 'job-prep' && <JobPrep progress={progress} updateProgress={updateProgress} />}
          {activeTab === 'job-search' && <JobSearch progress={progress} updateProgress={updateProgress} />}
          {activeTab === 'dsa-prep' && <DSAPractice progress={progress} updateProgress={updateProgress} />}
          {activeTab === 'programming-prep' && <ProgrammingAcademy progress={progress} updateProgress={updateProgress} />}
          {activeTab === 'company-prep' && <CompanyPrep />}
          {activeTab === 'exams' && <EntranceExams progress={progress} updateProgress={updateProgress} />}
          {activeTab === 'certs' && <Certifications />}
          {activeTab === 'resume' && <ResumeBuilder />}
          {activeTab === 'qar-prep' && <QARHub progress={progress} updateProgress={updateProgress} />}
          {activeTab === 'vacr-prep' && <VACRHub progress={progress} updateProgress={updateProgress} />}
          {activeTab === 'btech-guide' && <BTechGuide />}
        </div>
      </main>
    </div>
  );
};

export default App;
