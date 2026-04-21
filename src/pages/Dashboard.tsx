import { Button } from '../components/ui/Button';
import { Telescope, Users, BarChart3, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { name: 'Total Leads', value: '2,543', change: '+12.5%', icon: Users },
    { name: 'Opportunities', value: '1,205', change: '+18.2%', icon: Telescope },
    { name: 'Conversion Rate', value: '4.2%', change: '+2.4%', icon: BarChart3 },
    { name: 'Revenue', value: '$45,200', change: '+8.1%', icon: TrendingUp },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1>Dashboard Overview</h1>
          <p>Analyze your business performance at a glance.</p>
        </div>
        <Button variant="primary">
            Download Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-indigo-50 rounded-lg">
                  <Icon className="w-5 h-5 text-indigo-600" />
                </div>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                  {stat.change}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-8 rounded-xl shadow-md border border-gray-100">
              <h3 className="mb-4">Performance Trends</h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center border border-dashed border-gray-200">
                  <span className="text-gray-400 font-medium italic">Chart Visualization Placeholder</span>
              </div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
              <h3 className="mb-4">Recent Activity</h3>
              <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex gap-4 items-center p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                              <img src={`https://i.pravatar.cc/40?u=${i}`} alt="Avatar" />
                          </div>
                          <div>
                              <p className="text-sm font-semibold text-gray-900">User Action {i}</p>
                              <p className="text-xs text-gray-400">2 hours ago</p>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;
