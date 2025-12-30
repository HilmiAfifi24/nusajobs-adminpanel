'use client';

import { 
  TrendingUp, 
  Award, 
  Target, 
  Zap,
  ArrowUpRight,
  Users,
  Briefcase,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';

export function PlatformInsights() {
  const insights = [
    {
      id: '1',
      icon: TrendingUp,
      title: 'Platform Growth',
      value: '2,847',
      subtitle: 'Total Users',
      trend: '+23.5%',
      iconBg: 'bg-linear-to-br from-blue-500 to-cyan-500',
      trendColor: 'text-green-600',
      description: 'vs last month',
    },
    {
      id: '2',
      icon: Briefcase,
      title: 'Job Success Rate',
      value: '94.2%',
      subtitle: 'Positions Filled',
      trend: '+5.8%',
      iconBg: 'bg-linear-to-br from-purple-500 to-pink-500',
      trendColor: 'text-green-600',
      description: 'above target',
    },
    {
      id: '3',
      icon: Users,
      title: 'Active Candidates',
      value: '1,245',
      subtitle: 'This Week',
      trend: '+18.2%',
      iconBg: 'bg-linear-to-br from-orange-500 to-red-500',
      trendColor: 'text-green-600',
      description: 'weekly increase',
    },
  ];

  const achievements = [
    {
      id: '1',
      icon: Award,
      title: 'Top Platform Performance',
      description: 'Ranked #1 in job matching accuracy',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      id: '2',
      icon: Target,
      title: 'High Precision Matching',
      description: '98.5% candidate-job compatibility rate',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      id: '3',
      icon: Zap,
      title: 'Fast Processing',
      description: 'Average response time: 38ms',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
  ];

  const quickStats = [
    { label: 'Companies', value: '156', icon: Briefcase, color: 'text-blue-600' },
    { label: 'Recruiters', value: '342', icon: Users, color: 'text-purple-600' },
    { label: 'Jobs Posted', value: '1,089', icon: CheckCircle, color: 'text-green-600' },
  ];

  return (
    <Card className="border-0 shadow-lg overflow-hidden">
      <CardHeader className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Platform Insights
        </CardTitle>
        <p className="text-sm text-white/80 mt-1">Real-time performance metrics</p>
      </CardHeader>
      
      <CardContent className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 gap-4">
          {insights.map((insight) => {
            const Icon = insight.icon;
            return (
              <div 
                key={insight.id} 
                className="relative overflow-hidden rounded-xl bg-linear-to-br from-gray-50 to-white p-4 border border-gray-200 hover:shadow-md transition-all duration-200 group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`${insight.iconBg} p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">{insight.title}</p>
                      <div className="flex items-baseline gap-2 mt-1">
                        <h3 className="text-2xl font-bold text-gray-900">{insight.value}</h3>
                        <span className={`text-sm font-semibold ${insight.trendColor} flex items-center gap-0.5`}>
                          <ArrowUpRight className="h-3 w-3" />
                          {insight.trend}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{insight.subtitle} • {insight.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Stats Bar */}
        <div className="grid grid-cols-3 gap-3 p-4 bg-linear-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
          {quickStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <Icon className={`h-5 w-5 mx-auto mb-1 ${stat.color}`} />
                <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Achievements */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Award className="h-4 w-4 text-amber-500" />
            Platform Achievements
          </h4>
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <div 
                key={achievement.id} 
                className={`flex items-start gap-3 p-3 ${achievement.bgColor} rounded-lg border border-gray-200 hover:shadow-sm transition-all`}
              >
                <div className={`${achievement.color} mt-0.5`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h5 className="text-sm font-semibold text-gray-900">{achievement.title}</h5>
                  <p className="text-xs text-gray-600 mt-0.5">{achievement.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="pt-4 border-t border-gray-200">
          <p className="text-xs text-center text-gray-500">
            🚀 Last updated: {new Date().toLocaleString('en-US', { 
              month: 'short', 
              day: 'numeric', 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
