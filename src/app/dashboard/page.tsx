'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/presentation/context/AuthContext';
import { DashboardHeader } from '@/src/components/dashboard/DashboardHeader';
import { StatCard } from '@/src/components/dashboard/StatCard';
import { QuickActions } from '@/src/components/dashboard/QuickActions';
import { ActivityTimeline } from '@/src/components/dashboard/ActivityTimeline';
import { Building2, Users, Briefcase, FileText, CheckCircle, Clock } from 'lucide-react';
import { getAdminStats, type AdminStats } from '@/src/lib/services/statsService';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const [adminStatsData, setAdminStatsData] = useState<AdminStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (user?.role === 'admin') {
      loadAdminStats();
    }
  }, [user]);

  const loadAdminStats = async () => {
    try {
      setStatsLoading(true);
      const data = await getAdminStats(user?.company_id);
      setAdminStatsData(data);
    } catch (error) {
      console.error('Failed to load admin stats:', error);
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Stats for Admin
  const adminStats = [
    {
      title: 'Total Companies',
      value: statsLoading ? '...' : (adminStatsData?.totalCompanies.toString() || '0'),
      description: 'Registered companies',
      icon: Building2,
      gradient: 'from-blue-500 to-cyan-500',
      iconBg: 'from-blue-500 to-cyan-500',
      trend: { value: '12%', isPositive: true },
    },
    {
      title: 'Active Recruiters',
      value: statsLoading ? '...' : (adminStatsData?.activeRecruiters.toString() || '0'),
      description: 'Verified recruiters',
      icon: Users,
      gradient: 'from-purple-500 to-pink-500',
      iconBg: 'from-purple-500 to-pink-500',
      trend: { value: '8%', isPositive: true },
    },
    {
      title: 'Job Postings',
      value: statsLoading ? '...' : (adminStatsData?.jobPostings.toString() || '0'),
      description: 'Active positions',
      icon: Briefcase,
      gradient: 'from-orange-500 to-red-500',
      iconBg: 'from-orange-500 to-red-500',
      trend: { value: '15%', isPositive: true },
    },
  ];

  // Stats for Recruiter
  const recruiterStats = [
    {
      title: 'Active Jobs',
      value: '12',
      description: 'Open positions',
      icon: Briefcase,
      gradient: 'from-blue-500 to-cyan-500',
      iconBg: 'from-blue-500 to-cyan-500',
      trend: { value: '3', isPositive: true },
    },
    {
      title: 'Applications',
      value: '89',
      description: 'Pending review',
      icon: FileText,
      gradient: 'from-purple-500 to-pink-500',
      iconBg: 'from-purple-500 to-pink-500',
      trend: { value: '12', isPositive: true },
    },
    {
      title: 'Shortlisted',
      value: '24',
      description: 'Qualified candidates',
      icon: CheckCircle,
      gradient: 'from-green-500 to-emerald-500',
      iconBg: 'from-green-500 to-emerald-500',
      trend: { value: '5', isPositive: true },
    },
    {
      title: 'Interviews',
      value: '8',
      description: 'Scheduled this week',
      icon: Clock,
      gradient: 'from-orange-500 to-red-500',
      iconBg: 'from-orange-500 to-red-500',
      trend: { value: '2', isPositive: true },
    },
  ];

  const stats = user.role === 'admin' ? adminStats : recruiterStats;

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50">
      <DashboardHeader
        userEmail={user.email}
        userRole={user.role}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="container mx-auto p-6 space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h2 className="text-4xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Welcome back{user.role === 'admin' ? ', Administrator' : ''}!
          </h2>
          <p className="text-gray-600 flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            You&apos;re logged in as {user.email}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Quick Actions */}
        <QuickActions role={user.role} />

        {/* Activity Timeline & Additional Info */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ActivityTimeline />
          </div>

          {/* Account Info Card */}
          <div className="space-y-6">
            <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Email Verified</span>
                  <span className={`flex items-center gap-1 text-sm font-medium ${user.isEmailVerified ? 'text-green-600' : 'text-red-600'}`}>
                    {user.isEmailVerified ? (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        Verified
                      </>
                    ) : (
                      <>
                        <Clock className="h-4 w-4" />
                        Pending
                      </>
                    )}
                  </span>
                </div>
                <div className="h-px bg-gray-200" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Role</span>
                  <span className="rounded-full bg-linear-to-r from-indigo-100 to-purple-100 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200 capitalize">
                    {user.role}
                  </span>
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="rounded-xl bg-linear-to-br from-green-500 to-emerald-500 p-6 shadow-lg text-white">
              <h3 className="text-lg font-semibold mb-2">System Status</h3>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-3 w-3 rounded-full bg-white animate-pulse" />
                <span className="text-sm font-medium">All systems operational</span>
              </div>
              <div className="space-y-2 text-sm opacity-90">
                <div className="flex justify-between">
                  <span>API Response</span>
                  <span className="font-semibold">98ms</span>
                </div>
                <div className="flex justify-between">
                  <span>Uptime</span>
                  <span className="font-semibold">99.9%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
