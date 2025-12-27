'use client';

import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/src/components/ui/card';

interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  gradient: string;
  iconBg: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export function StatCard({ title, value, description, icon: Icon, gradient, iconBg, trend }: StatCardProps) {
  return (
    <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-linear-to-br ${gradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
      
      {/* Glow Effect */}
      <div className={`absolute -inset-1 bg-linear-to-br ${gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity`} />

      <CardContent className="relative p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-gray-900">{value}</p>
              {trend && (
                <span className={`text-sm font-medium ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {trend.isPositive ? '↑' : '↓'} {trend.value}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500">{description}</p>
          </div>

          {/* Icon Container */}
          <div className="relative">
            <div className={`absolute inset-0 bg-linear-to-br ${gradient} blur-lg opacity-50`} />
            <div className={`relative flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br ${iconBg} shadow-lg group-hover:scale-110 transition-transform`}>
              <Icon className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        {/* Progress Bar (Optional) */}
        <div className="mt-4 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-linear-to-r ${gradient} rounded-full transition-all duration-1000 ease-out`}
            style={{ width: '75%' }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
