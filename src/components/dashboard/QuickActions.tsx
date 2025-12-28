'use client';

import { useRouter } from 'next/navigation';
import { Users, Building2, Briefcase, FileText, TrendingUp, UserCheck } from 'lucide-react';

interface QuickAction {
  title: string;
  description: string;
  icon: any;
  gradient: string;
  href: string;
}

interface QuickActionsProps {
  role: string;
}

export function QuickActions({ role }: QuickActionsProps) {
  const router = useRouter();
  const adminActions: QuickAction[] = [
    {
      title: 'Manage Companies',
      description: 'View and approve company registrations',
      icon: Building2,
      gradient: 'from-blue-500 to-cyan-500',
      href: '/dashboard/companies',
    },
    {
      title: 'Manage Recruiters',
      description: 'Control recruiter access and permissions',
      icon: Users,
      gradient: 'from-purple-500 to-pink-500',
      href: '/dashboard/recruiters',
    },
    {
      title: 'View All Jobs',
      description: 'Monitor and moderate job postings',
      icon: Briefcase,
      gradient: 'from-orange-500 to-red-500',
      href: '/dashboard/jobs',
    },
    {
      title: 'System Reports',
      description: 'View analytics and system reports',
      icon: FileText,
      gradient: 'from-green-500 to-emerald-500',
      href: '/dashboard/reports',
    },
  ];

  const recruiterActions: QuickAction[] = [
    {
      title: 'Post New Job',
      description: 'Create a new job posting',
      icon: Briefcase,
      gradient: 'from-blue-500 to-cyan-500',
      href: '/dashboard/jobs/new',
    },
    {
      title: 'View Applications',
      description: 'Review candidate applications',
      icon: FileText,
      gradient: 'from-purple-500 to-pink-500',
      href: '/dashboard/applications',
    },
    {
      title: 'Manage Candidates',
      description: 'Track and manage applicants',
      icon: UserCheck,
      gradient: 'from-orange-500 to-red-500',
      href: '/dashboard/candidates',
    },
    {
      title: 'Analytics',
      description: 'View hiring statistics',
      icon: TrendingUp,
      gradient: 'from-green-500 to-emerald-500',
      href: '/dashboard/analytics',
    },
  ];

  const actions = role === 'admin' ? adminActions : recruiterActions;

  const handleActionClick = (href: string) => {
    router.push(href);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {actions.map((action) => (
          <button
            key={action.title}
            onClick={() => handleActionClick(action.href)}
            className="group relative overflow-hidden rounded-xl bg-white p-6 text-left shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
          >
            {/* Background Gradient on Hover */}
            <div className={`absolute inset-0 bg-linear-to-br ${action.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />

            {/* Icon */}
            <div className="relative mb-4">
              <div className={`absolute inset-0 bg-linear-to-br ${action.gradient} blur-lg opacity-0 group-hover:opacity-50 transition-opacity`} />
              <div className={`relative inline-flex h-12 w-12 items-center justify-center rounded-lg bg-linear-to-br ${action.gradient} shadow-lg group-hover:scale-110 transition-transform`}>
                <action.icon className="h-6 w-6 text-white" />
              </div>
            </div>

            {/* Content */}
            <h4 className="mb-1 font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
              {action.title}
            </h4>
            <p className="text-sm text-gray-500">{action.description}</p>

            {/* Arrow Icon */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
