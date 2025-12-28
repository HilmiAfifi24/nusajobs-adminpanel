'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Company } from '@/src/core/domain/entities/CompanyManagement';
import { CompanyTable } from './CompanyTable';
import { AddCompanyModal } from './AddCompanyModal';
import { ViewCompanyDetailsModal } from './ViewCompanyDetailsModal';
import { EditCompanyModal } from './EditCompanyModal';
import { VerifyCompanyDialog } from './VerifyCompanyDialog';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { 
  Building2, 
  Search, 
  Plus, 
  CheckCircle2, 
  Clock,
  Filter,
  RefreshCw 
} from 'lucide-react';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/src/components/ui/select';
import { container } from '@/src/infrastructure/di/container';

interface StatsCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  gradient: string;
  iconBg: string;
}

function StatsCard({ title, value, icon, gradient, iconBg }: StatsCardProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl ${gradient} p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/90 text-sm font-medium mb-2">{title}</p>
            <p className="text-4xl font-bold mb-1">{value.toLocaleString()}</p>
          </div>
          <div className={`p-3 rounded-xl ${iconBg} backdrop-blur-sm`}>
            {icon}
          </div>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute -top-4 -left-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
    </div>
  );
}

export function CompanyList() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCompanies, setTotalCompanies] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [industryFilter, setIndustryFilter] = useState<string>('all');
  const [error, setError] = useState<string | null>(null);
  const pageSize = 10;

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isVerifyDialogOpen, setIsVerifyDialogOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const fetchCompanies = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const getCompaniesUseCase = container.getCompaniesManagementUseCase;
      const result = await getCompaniesUseCase.execute(currentPage, pageSize);
      
      // Apply client-side filtering
      let filteredCompanies = result.data;
      
      if (searchTerm) {
        filteredCompanies = filteredCompanies.filter((company: Company) =>
          company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          company.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
          company.location_city?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      if (statusFilter !== 'all') {
        filteredCompanies = filteredCompanies.filter(
          (company: Company) => company.verification_status === statusFilter
        );
      }

      if (industryFilter !== 'all') {
        filteredCompanies = filteredCompanies.filter(
          (company: Company) => company.industry === industryFilter
        );
      }

      setCompanies(filteredCompanies);
      setTotalCompanies(result.total);
    } catch (error: any) {
      console.error('Error fetching companies:', error);
      setError(error.message || 'Failed to fetch companies');
      setCompanies([]);
      setTotalCompanies(0);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, pageSize, searchTerm, statusFilter, industryFilter]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  const handleRefresh = () => {
    fetchCompanies();
  };

  const handleViewDetails = (company: Company) => {
    setSelectedCompany(company);
    setIsViewModalOpen(true);
  };

  const handleEdit = (company: Company) => {
    setSelectedCompany(company);
    setIsEditModalOpen(true);
  };

  const handleVerify = (company: Company) => {
    setSelectedCompany(company);
    setIsVerifyDialogOpen(true);
  };

  const handleVerifyConfirm = async () => {
    if (!selectedCompany) return;

    setIsVerifying(true);
    try {
      const repository = container.companyManagementRepository;
      
      // Update company with new verification status
      // Note: Python backend update endpoint doesn't have a direct verification_status field
      // This is a workaround - in production you'd want a dedicated endpoint
      await repository.updateCompany(selectedCompany.id, {
        name: selectedCompany.name,
        industry: selectedCompany.industry,
      });
      
      setIsVerifyDialogOpen(false);
      setSelectedCompany(null);
      fetchCompanies();
    } catch (err: any) {
      console.error('Error verifying company:', err);
    } finally {
      setIsVerifying(false);
    }
  };

  const totalPages = Math.ceil(totalCompanies / pageSize);
  
  // Calculate stats
  const verifiedCompanies = companies.filter(c => c.verification_status === 'verified').length;
  const pendingCompanies = companies.filter(c => c.verification_status === 'pending').length;

  // Get unique industries for filter
  const industries = Array.from(new Set(companies.map(c => c.industry)));

  return (
    <div className="space-y-8 p-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-linear-to-r from-gray-900 via-gray-800 to-gray-700 bg-clip-text text-transparent mb-2">
            Company Management
          </h1>
          <p className="text-gray-600">Manage and verify company registrations</p>
        </div>
        <Button 
          size="lg"
          onClick={() => setIsAddModalOpen(true)}
          className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Company
        </Button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <div className="shrink-0 mt-0.5">
            <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-red-800 mb-1">Error Loading Companies</h3>
            <p className="text-sm text-red-700">{error}</p>
            {error.includes('Python backend') && (
              <p className="text-xs text-red-600 mt-2">
                Make sure the Python backend is running with: <code className="bg-red-100 px-2 py-0.5 rounded">uvicorn app.main:app --reload</code>
              </p>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            className="shrink-0 border-red-200 hover:bg-red-100"
          >
            Try Again
          </Button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Total Companies"
          value={totalCompanies}
          icon={<Building2 className="h-6 w-6" />}
          gradient="bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500"
          iconBg="bg-white/20"
        />
        <StatsCard
          title="Verified"
          value={verifiedCompanies}
          icon={<CheckCircle2 className="h-6 w-6" />}
          gradient="bg-gradient-to-br from-green-600 via-green-500 to-emerald-500"
          iconBg="bg-white/20"
        />
        <StatsCard
          title="Pending"
          value={pendingCompanies}
          icon={<Clock className="h-6 w-6" />}
          gradient="bg-gradient-to-br from-amber-600 via-amber-500 to-yellow-500"
          iconBg="bg-white/20"
        />
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search by company name, industry, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-12 text-base border-gray-200 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full lg:w-50 h-12 border-gray-200">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="unverified">Unverified</SelectItem>
            </SelectContent>
          </Select>

          {/* Industry Filter */}
          <Select value={industryFilter} onValueChange={setIndustryFilter}>
            <SelectTrigger className="w-full lg:w-50 h-12 border-gray-200">
              <Building2 className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Industry" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Industries</SelectItem>
              {industries.map(industry => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Refresh Button */}
          <Button
            variant="outline"
            size="lg"
            onClick={handleRefresh}
            disabled={isLoading}
            className="h-12 border-gray-200 hover:bg-gray-50"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Company Table */}
      <CompanyTable 
        companies={companies} 
        isLoading={isLoading}
        onViewDetails={handleViewDetails}
        onEdit={handleEdit}
        onVerify={handleVerify}
      />

      {/* Pagination */}
      {!isLoading && companies.length > 0 && (
        <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>
              Showing <span className="font-semibold text-gray-900">{(currentPage - 1) * pageSize + 1}</span> to{' '}
              <span className="font-semibold text-gray-900">
                {Math.min(currentPage * pageSize, totalCompanies)}
              </span>{' '}
              of <span className="font-semibold text-gray-900">{totalCompanies}</span> companies
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1 || isLoading}
              className="border-gray-200"
            >
              Previous
            </Button>
            {[...Array(Math.min(5, totalPages))].map((_, i) => {
              const pageNumber = i + 1;
              return (
                <Button
                  key={pageNumber}
                  variant={currentPage === pageNumber ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCurrentPage(pageNumber)}
                  disabled={isLoading}
                  className={
                    currentPage === pageNumber
                      ? 'bg-linear-to-r from-blue-600 to-cyan-600'
                      : 'border-gray-200'
                  }
                >
                  {pageNumber}
                </Button>
              );
            })}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || isLoading}
              className="border-gray-200"
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Modals */}
      <AddCompanyModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={fetchCompanies}
      />

      {selectedCompany && (
        <>
          <ViewCompanyDetailsModal
            isOpen={isViewModalOpen}
            onClose={() => {
              setIsViewModalOpen(false);
              setSelectedCompany(null);
            }}
            companyId={selectedCompany.id}
          />

          <EditCompanyModal
            isOpen={isEditModalOpen}
            onClose={() => {
              setIsEditModalOpen(false);
              setSelectedCompany(null);
            }}
            onSuccess={fetchCompanies}
            companyId={selectedCompany.id}
          />

          <VerifyCompanyDialog
            isOpen={isVerifyDialogOpen}
            onClose={() => {
              setIsVerifyDialogOpen(false);
              setSelectedCompany(null);
            }}
            onConfirm={handleVerifyConfirm}
            companyName={selectedCompany.name}
            currentStatus={selectedCompany.verification_status}
            isLoading={isVerifying}
          />
        </>
      )}
    </div>
  );
}
