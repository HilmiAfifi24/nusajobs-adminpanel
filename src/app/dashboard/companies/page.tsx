'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useAuth } from '@/src/presentation/context/AuthContext';
import { Company } from '@/src/core/domain/entities/CompanyManagement';
import { container } from '@/src/infrastructure/di/container';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Skeleton } from '@/src/components/ui/skeleton';
import { 
  Building2, 
  Plus, 
  MapPin, 
  Globe, 
  CheckCircle2,
  Clock,
  AlertCircle,
  Edit,
  RefreshCw
} from 'lucide-react';
import { AddCompanyModal } from '@/src/components/dashboard/AddCompanyModal';
import { EditCompanyModal } from '@/src/components/dashboard/EditCompanyModal';
import { toast } from 'sonner';

export default function CompaniesPage() {
  // const router = useRouter();
  const { user } = useAuth();
  const [company, setCompany] = useState<Company | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    if (user?.role === 'admin') {
      loadCompany();
    }
  }, [user]);

  const loadCompany = async () => {
    setIsLoading(true);
    try {
      const result = await container.getMyCompanyUseCase.execute();
      console.log('Company data from backend:', result);
      
      if (result) {
        console.log('Logo URL:', result?.logo_url);
        setCompany(result);
      } else {
        console.log('Admin does not have a company yet - this is expected for new admins');
        setCompany(null);
      }
    } catch (error: any) {
      console.error('Error fetching company:', error);
      // Only show error toast for actual errors, not for "no company" case
      if (!error.message?.includes('404') && !error.message?.includes('not found')) {
        toast.error(error.message || 'Failed to fetch company');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompanyCreated = () => {
    loadCompany();
    setIsAddModalOpen(false);
    toast.success('Company created successfully!');
  };

  const handleCompanyUpdated = () => {
    loadCompany();
    setIsEditModalOpen(false);
    toast.success('Company updated successfully!');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return (
          <Badge className="bg-linear-to-r from-green-500 to-emerald-600 text-white border-none">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Verified
          </Badge>
        );
      case 'pending':
        return (
          <Badge className="bg-linear-to-r from-amber-500 to-yellow-600 text-white border-none">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      default:
        return (
          <Badge className="bg-linear-to-r from-gray-400 to-slate-500 text-white border-none">
            <AlertCircle className="h-3 w-3 mr-1" />
            Unverified
          </Badge>
        );
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
        <div className="container mx-auto py-10 px-4 max-w-7xl">
          <div className="flex justify-between items-center mb-10">
            <Skeleton className="h-12 w-64" />
            <Skeleton className="h-12 w-40" />
          </div>
          <Card className="border-none shadow-xl">
            <CardContent className="p-8">
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      <div className="container mx-auto py-10 px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-purple-600 rounded-2xl blur-lg opacity-70 animate-pulse"></div>
                <div className="relative p-4 bg-linear-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
                  <Building2 className="h-10 w-10 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Company Management
                </h1>
                <p className="text-gray-600 mt-2 text-lg">
                  Manage your company information
                </p>
              </div>
            </div>
            
            {/* Show Add Company button only if admin doesn't have a company */}
            {!company && (
              <Button 
                onClick={() => setIsAddModalOpen(true)}
                size="lg"
                className="group relative overflow-hidden bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-6 text-lg rounded-xl"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Plus className="h-6 w-6 group-hover:rotate-90 transition-transform duration-300" />
                  Add Company
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
            )}

            {/* Show refresh button if company exists */}
            {company && (
              <Button 
                onClick={loadCompany}
                size="lg"
                variant="outline"
                className="border-2 border-gray-200 hover:bg-gray-50"
              >
                <RefreshCw className="h-5 w-5 mr-2" />
                Refresh
              </Button>
            )}
          </div>
        </div>

        {/* Company Card or Empty State */}
        {company ? (
          <Card className="group relative overflow-hidden border-none shadow-2xl bg-white/90 backdrop-blur-sm transform transition-all duration-500">
            {/* Gradient Border Effect */}
            <div className="absolute inset-0 bg-linear-to-br from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
            <div className="absolute inset-0.5 bg-white rounded-xl"></div>
            
            <div className="relative z-10">
              <CardHeader className="pb-6 border-b border-gray-100">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="flex items-start gap-4">
                    {company.logo_url ? (
                      <Image 
                        src={company.logo_url} 
                        alt={company.name}
                        width={80}
                        height={80}
                        unoptimized
                        className="rounded-xl object-cover shadow-md"
                      />
                    ) : (
                      <div className="h-20 w-20 bg-linear-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center">
                        <Building2 className="h-10 w-10 text-blue-600" />
                      </div>
                    )}
                    <div>
                      <CardTitle className="text-3xl mb-2 font-bold bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                        {company.name}
                      </CardTitle>
                      <div className="flex flex-wrap items-center gap-2">
                        {getStatusBadge(company.verification_status)}
                        <Badge variant="outline" className="border-blue-200 text-blue-700 bg-blue-50">
                          {company.industry}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => setIsEditModalOpen(true)}
                    size="lg"
                    className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Edit className="h-5 w-5 mr-2" />
                    Edit Company
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Description */}
                  {company.description && (
                    <div className="md:col-span-2 bg-gray-50 rounded-xl p-6">
                      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-blue-600" />
                        About
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {company.description}
                      </p>
                    </div>
                  )}

                  {/* Location */}
                  {(company.location_city || company.location_country) && (
                    <div className="bg-blue-50 rounded-xl p-6">
                      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        Location
                      </h3>
                      <p className="text-gray-600">
                        {[company.location_city, company.location_country]
                          .filter(Boolean)
                          .join(', ')}
                      </p>
                    </div>
                  )}

                  {/* Website */}
                  {company.website_url && (
                    <div className="bg-purple-50 rounded-xl p-6">
                      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <Globe className="h-4 w-4 text-purple-600" />
                        Website
                      </h3>
                      <a
                        href={company.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-600 hover:text-purple-700 hover:underline break-all"
                      >
                        {company.website_url}
                      </a>
                    </div>
                  )}

                  {/* Created Date */}
                  <div className="bg-green-50 rounded-xl p-6">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-green-600" />
                      Created
                    </h3>
                    <p className="text-gray-600">
                      {new Date(company.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>

                  {/* Updated Date */}
                  <div className="bg-amber-50 rounded-xl p-6">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                      <RefreshCw className="h-4 w-4 text-amber-600" />
                      Last Updated
                    </h3>
                    <p className="text-gray-600">
                      {new Date(company.updated_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        ) : (
          <Card className="border-none shadow-2xl bg-white/80 backdrop-blur-xl">
            <CardContent className="p-16">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-purple-600 rounded-full blur-2xl opacity-30"></div>
                  <div className="relative p-6 bg-linear-to-br from-blue-100 to-purple-100 rounded-full">
                    <Building2 className="h-20 w-20 text-blue-600" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-3">
                  No Company Yet
                </h3>
                <p className="text-gray-600 text-lg mb-8 max-w-md">
                  Get started by creating your company profile to manage jobs and recruiters
                </p>
                <Button 
                  onClick={() => setIsAddModalOpen(true)}
                  size="lg"
                  className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 px-8 py-6 text-lg"
                >
                  <Plus className="h-6 w-6 mr-2" />
                  Create Company
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Modals */}
        <AddCompanyModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSuccess={handleCompanyCreated}
        />

        {company && (
          <EditCompanyModal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            onSuccess={handleCompanyUpdated}
            companyId={company.id}
          />
        )}
      </div>
    </div>
  );
}
