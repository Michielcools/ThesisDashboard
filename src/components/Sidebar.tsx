import { LayoutDashboard, Activity, GraduationCap, Users, Settings, Plus, HelpCircle, School, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'timeline', icon: Activity, label: 'Timeline' },
    { id: 'grades', icon: GraduationCap, label: 'Grades' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-48 bg-surface border-r border-surface-container-high flex flex-col pt-12 pb-8 px-4 z-50">
      <div className="px-4 mb-12">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-sm">
            <School size={20} />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-primary font-headline tracking-tight">The Atelier</h2>
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Advanced Scholar Program</p>
          </div>
        </div>
      </div>

      <nav className="flex-grow space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === item.id
                ? 'bg-surface-container text-primary font-bold'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-primary' : 'text-on-surface-variant'} />
            <span className="text-sm font-medium">{item.label}</span>
            {activeTab === item.id && (
              <motion.div
                layoutId="active-pill"
                className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
              />
            )}
          </button>
        ))}
      </nav>

      <div className="pt-4 mt-auto border-t border-surface-container-high space-y-4">
      </div>
    </aside>
  );
}
