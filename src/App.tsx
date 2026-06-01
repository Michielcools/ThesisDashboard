import { useState, useEffect } from 'react';
import { Search, Bell, HelpCircle } from 'lucide-react';
import Sidebar from './components/Sidebar';
import SetupModal from './components/SetupModal';
import Overview from './screens/Overview';
import Breakdown from './screens/Breakdown';
import Schedule from './screens/Schedule';
import Settings from './screens/Settings';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedChapterId, setSelectedChapterId] = useState(4);
  const [isSetupComplete, setIsSetupComplete] = useState(() => {
    return localStorage.getItem('atelier_setup_complete') === 'true';
  });
  const [userSettings, setUserSettings] = useState(() => {
    const saved = localStorage.getItem('atelier_user_settings');
    return saved ? JSON.parse(saved) : { comparePeers: true, targetGrade: 'higher' };
  });

  const [deadlines, setDeadlines] = useState<Record<number, string>>({
    1: '23-02-2024',
    2: '01-03-2024',
    3: '08-03-2024',
    4: '15-03-2024',
    5: '22-03-2024',
    6: '29-03-2024',
    7: '19-04-2024',
    8: '26-04-2024',
    9: '03-05-2024',
    10: '10-05-2024',
    11: '17-05-2024',
    12: '24-05-2024',
    13: '31-05-2024',
    14: '07-06-2024',
    15: '14-06-2024',
  });

  useEffect(() => {
    localStorage.setItem('atelier_user_settings', JSON.stringify(userSettings));
  }, [userSettings]);

  const handleSetupComplete = (settings: { comparePeers: boolean; targetGrade: string }) => {
    setUserSettings(settings);
    setIsSetupComplete(true);
    localStorage.setItem('atelier_setup_complete', 'true');
    localStorage.setItem('atelier_user_settings', JSON.stringify(settings));
  };

  const handleChapterSelect = (id: number) => {
    setSelectedChapterId(id);
    setActiveTab('grades');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview onChapterSelect={handleChapterSelect} deadlines={deadlines} userSettings={userSettings} />;
      case 'timeline':
        return <Schedule onChapterSelect={handleChapterSelect} deadlines={deadlines} setDeadlines={setDeadlines} />;
      case 'grades':
        return <Breakdown selectedChapterId={selectedChapterId} onChapterSelect={handleChapterSelect} onTabChange={setActiveTab} deadlines={deadlines} userSettings={userSettings} />;
      case 'settings':
        return <Settings userSettings={userSettings} setUserSettings={setUserSettings} />;
      default:
        return <Overview onChapterSelect={handleChapterSelect} deadlines={deadlines} userSettings={userSettings} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-surface">
      {!isSetupComplete && <SetupModal onComplete={handleSetupComplete} />}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-48 flex flex-col">
        {/* Top App Bar */}
        <header className="sticky top-0 z-40 flex justify-between items-center px-12 py-6 bg-surface/80 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <h2 className="font-headline text-2xl font-extrabold tracking-tight text-primary">
              {activeTab === 'overview' ? 'Scholar Dashboard' : 
               activeTab === 'timeline' ? 'Course Schedule' : 
               activeTab === 'settings' ? 'Configure The Atelier' :
               activeTab === 'grades' ? 'Academic Overview' : 'The Atelier'}
            </h2>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center bg-surface-container-low px-4 py-2.5 rounded-full border border-outline-variant/20 focus-within:bg-surface-container-lowest transition-colors">
              <Search size={16} className="text-on-surface-variant mr-3" />
              <input 
                type="text" 
                placeholder="Search archive..." 
                className="bg-transparent border-none focus:ring-0 text-sm w-48 font-medium placeholder:text-on-surface-variant/50"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2.5 rounded-full hover:bg-surface-container-low transition-colors text-on-surface-variant">
                <Bell size={20} />
              </button>
              <button className="p-2.5 rounded-full hover:bg-surface-container-low transition-colors text-on-surface-variant">
                <HelpCircle size={20} />
              </button>
            </div>
            
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/10 shadow-sm cursor-pointer hover:scale-105 transition-transform">
              <img 
                src="https://picsum.photos/seed/scholar/100/100" 
                alt="User profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="px-12 pb-12">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
