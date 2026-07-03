import { PremiumCard } from '@/components/ui/PremiumCard';
import { FileText, Eye, Users, TrendingUp } from 'lucide-react';

const stats = [
  { label: 'Total Articles', value: '124', icon: FileText, change: '+12%' },
  { label: 'Total Views', value: '45.2k', icon: Eye, change: '+18%' },
  { label: 'Subscribers', value: '1,205', icon: Users, change: '+5%' },
  { label: 'SEO Score', value: '94/100', icon: TrendingUp, change: '+2%' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Welcome back, Admin</h2>
        <p className="text-surface-300 mt-2">Here is what is happening with Randomous today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <PremiumCard key={stat.label}>
            <div className="flex justify-between items-start">
              <div className="p-2 bg-white/5 rounded-xl">
                <stat.icon size={24} className="text-white" />
              </div>
              <span className="text-xs font-medium text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-sm text-surface-300 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold mt-1">{stat.value}</p>
            </div>
          </PremiumCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <PremiumCard className="lg:col-span-2 min-h-[300px]">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <p className="text-surface-300 italic">No recent articles published.</p>
        </PremiumCard>
        
        <PremiumCard className="min-h-[300px]">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <button className="w-full bg-white text-black py-3 rounded-xl font-bold hover:opacity-90 transition-all mb-3">
            Write New Article
          </button>
          <button className="w-full bg-surface-200 text-white py-3 rounded-xl font-bold hover:bg-surface-300 transition-all">
            Upload Media
          </button>
        </PremiumCard>
      </div>
    </div>
  );
}