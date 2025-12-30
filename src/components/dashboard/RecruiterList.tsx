'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { container } from '@/src/infrastructure/di/container';
import { Recruiter, PaginationMeta } from '@/src/core/domain/entities/Recruiter';
import { RecruiterTable } from './RecruiterTable';import { CreateRecruiterModal } from './CreateRecruiterModal';import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/src/components/ui/pagination';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import { 
  Plus, 
  RefreshCw, 
  AlertCircle, 
  Search, 
  Filter,
  Download,
  Users,
  TrendingUp
} from 'lucide-react';

export function RecruiterList() {
  const [recruiters, setRecruiters] = useState<Recruiter[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const itemsPerPage = 20;

  const fetchRecruiters = async (page: number) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await container.getRecruitersUseCase.execute(page, itemsPerPage);
      setRecruiters(result.data);
      setMeta(result.meta);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch recruiters');
      console.error('Error fetching recruiters:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecruiters(currentPage);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRefresh = () => {
    fetchRecruiters(currentPage);
  };

  const handleCreateSuccess = () => {
    fetchRecruiters(currentPage);
  };

  // Calculate active recruiters count
  const activeRecruitersCount = useMemo(() => {
    return recruiters.filter(recruiter => recruiter.isActive).length;
  }, [recruiters]);

  // Filter recruiters based on search query
  const filteredRecruiters = useMemo(() => {
    if (!searchQuery.trim()) return recruiters;
    
    const query = searchQuery.toLowerCase();
    return recruiters.filter(
      (recruiter) =>
        recruiter.name.toLowerCase().includes(query) ||
        recruiter.email.toLowerCase().includes(query) ||
        recruiter.companyName.toLowerCase().includes(query)
    );
  }, [recruiters, searchQuery]);

  // Generate page numbers for pagination
  const generatePageNumbers = () => {
    if (!meta) return [];
    
    const pages: (number | string)[] = [];
    const totalPages = meta.totalPages;
    const current = currentPage;

    if (totalPages <= 7) {
      // Show all pages if 7 or fewer
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (current > 3) {
        pages.push('...');
      }

      // Show pages around current page
      for (let i = Math.max(2, current - 1); i <= Math.min(totalPages - 1, current + 1); i++) {
        pages.push(i);
      }

      if (current < totalPages - 2) {
        pages.push('...');
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="space-y-6">
      {/* Header Section with Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-linear-to-br from-blue-50 to-cyan-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Recruiters</p>
                <h3 className="text-3xl font-bold text-blue-900 mt-1">
                  {meta?.totalItems || 0}
                </h3>
              </div>
              <div className="p-3 bg-blue-500 rounded-xl shadow-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-linear-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Active Now</p>
                <h3 className="text-3xl font-bold text-green-900 mt-1">
                  {activeRecruitersCount}
                </h3>
              </div>
              <div className="p-3 bg-green-500 rounded-xl shadow-lg">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-linear-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">This Month</p>
                <h3 className="text-3xl font-bold text-purple-900 mt-1">
                  +12
                </h3>
              </div>
              <div className="p-3 bg-purple-500 rounded-xl shadow-lg">
                <Plus className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Card */}
      <Card className="shadow-lg border-gray-200">
        <CardHeader className="border-b bg-linear-to-r from-gray-50 to-white">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <CardTitle className="text-2xl font-bold bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Manage Recruiters
              </CardTitle>
              <CardDescription className="mt-2 text-base">
                View and manage all recruiter accounts in your system
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isLoading}
                className="hover:bg-gray-100"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="hover:bg-gray-100"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button 
                size="sm"                onClick={() => setIsCreateModalOpen(true)}                className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-md"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Recruiter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          {/* Search and Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by name, email, or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <Button 
              variant="outline" 
              className="sm:w-auto hover:bg-gray-100 h-11"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

          <RecruiterTable recruiters={filteredRecruiters} isLoading={isLoading} onRefresh={handleRefresh} />

          {/* Pagination */}
          {meta && meta.totalPages > 1 && (
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t">
              <div className="text-sm text-gray-600 font-medium">
                Showing <span className="text-gray-900 font-semibold">{((currentPage - 1) * itemsPerPage) + 1}</span> to{' '}
                <span className="text-gray-900 font-semibold">{Math.min(currentPage * itemsPerPage, meta.totalItems)}</span> of{' '}
                <span className="text-gray-900 font-semibold">{meta.totalItems}</span> recruiters
              </div>

              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => handlePageChange(currentPage - 1)}
                      className={
                        !meta.hasPreviousPage
                          ? 'pointer-events-none opacity-50'
                          : 'cursor-pointer hover:bg-gray-100'
                      }
                    />
                  </PaginationItem>

                  {generatePageNumbers().map((page, index) => (
                    <PaginationItem key={index}>
                      {page === '...' ? (
                        <span className="px-4 text-gray-400">...</span>
                      ) : (
                        <PaginationLink
                          onClick={() => handlePageChange(page as number)}
                          isActive={currentPage === page}
                          className={
                            currentPage === page
                              ? 'cursor-pointer bg-linear-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700'
                              : 'cursor-pointer hover:bg-gray-100'
                          }
                        >
                          {page}
                        </PaginationLink>
                      )}
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      onClick={() => handlePageChange(currentPage + 1)}
                      className={
                        !meta.hasNextPage
                          ? 'pointer-events-none opacity-50'
                          : 'cursor-pointer hover:bg-gray-100'
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Recruiter Modal */}
      <CreateRecruiterModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />
    </div>
  );
}
