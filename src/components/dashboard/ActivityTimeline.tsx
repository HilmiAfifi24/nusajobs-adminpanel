'use client';

import { CheckCircle, Clock, AlertCircle, UserPlus, Briefcase } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';

interface Activity {
  id: string;
  type: 'success' | 'pending' | 'warning';
  icon: any;
  title: string;
  description: string;
  time: string;
}

export function ActivityTimeline() {
  const activities: Activity[] = [
    {
      id: '1',
      type: 'success',
      icon: CheckCircle,
      title: 'New Company Approved',
      description: 'TechCorp Indonesia has been approved',
      time: '2 minutes ago',
    },
    {
      id: '2',
      type: 'pending',
      icon: Clock,
      title: 'Pending Verification',
      description: 'Digital Solutions awaiting approval',
      time: '15 minutes ago',
    },
    {
      id: '3',
      type: 'success',
      icon: UserPlus,
      title: 'New Recruiter',
      description: 'John Doe joined as recruiter',
      time: '1 hour ago',
    },
    {
      id: '4',
      type: 'success',
      icon: Briefcase,
      title: 'Job Posted',
      description: 'Senior Frontend Developer position',
      time: '2 hours ago',
    },
    {
      id: '5',
      type: 'warning',
      icon: AlertCircle,
      title: 'Review Required',
      description: 'Report flagged for inappropriate content',
      time: '3 hours ago',
    },
  ];

  const getActivityStyles = (type: Activity['type']) => {
    switch (type) {
      case 'success':
        return {
          iconBg: 'bg-green-100',
          iconColor: 'text-green-600',
          dotColor: 'bg-green-500',
        };
      case 'pending':
        return {
          iconBg: 'bg-blue-100',
          iconColor: 'text-blue-600',
          dotColor: 'bg-blue-500',
        };
      case 'warning':
        return {
          iconBg: 'bg-orange-100',
          iconColor: 'text-orange-600',
          dotColor: 'bg-orange-500',
        };
    }
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-indigo-600" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const styles = getActivityStyles(activity.type);
            const Icon = activity.icon;

            return (
              <div key={activity.id} className="relative flex gap-4">
                {/* Timeline Line */}
                {index !== activities.length - 1 && (
                  <div className="absolute left-6 top-12 h-full w-0.5 bg-gray-200" />
                )}

                {/* Icon */}
                <div className="relative">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${styles.iconBg} shadow-sm`}>
                    <Icon className={`h-5 w-5 ${styles.iconColor}`} />
                  </div>
                  <div className={`absolute -bottom-2 -right-2 h-4 w-4 rounded-full ${styles.dotColor} border-2 border-white`} />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-1 pb-4">
                  <div className="flex items-start justify-between">
                    <h4 className="font-semibold text-gray-900">{activity.title}</h4>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                  <p className="text-sm text-gray-600">{activity.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <button className="mt-4 w-full rounded-lg border border-gray-200 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
          View All Activity
        </button>
      </CardContent>
    </Card>
  );
}
