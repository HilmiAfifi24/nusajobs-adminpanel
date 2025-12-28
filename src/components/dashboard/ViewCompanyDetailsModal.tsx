'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/src/components/ui/dialog';
import { Company } from '@/src/core/domain/entities/CompanyManagement';
import { Badge } from '@/src/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/src/components/ui/avatar';
import { 
  Building2, 
  MapPin, 
  Globe, 
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { container } from '@/src/infrastructure/di/container';

interface ViewCompanyDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  companyId: string;
}

export function ViewCompanyDetailsModal({ isOpen, onClose, companyId }: ViewCompanyDetailsModalProps) {
  const [company, setCompany] = useState<Company | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCompanyDetails = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const repository = container.companyManagementRepository;
      const data = await repository.getCompanyById(companyId);
      setCompany(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch company details');
    } finally {
      setIsLoading(false);
    }
  }, [companyId]);

  useEffect(() => {
    if (isOpen && companyId) {
      fetchCompanyDetails();
    }
  }, [isOpen, companyId, fetchCompanyDetails]);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
        return <CheckCircle2 className="h-5 w-5" />;
      case 'pending':
        return <Clock className="h-5 w-5" />;
      default:
        return <AlertCircle className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border-green-200';
      case 'pending':
        return 'bg-gradient-to-r from-yellow-50 to-amber-50 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gradient-to-r from-gray-50 to-slate-50 text-gray-700 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Building2 className="h-6 w-6 text-blue-600" />
            Company Details
          </DialogTitle>
        </DialogHeader>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {company && !isLoading && (
          <div className="space-y-6">
            {/* Header with Logo */}
            <div className="flex items-start gap-4 p-6 bg-linear-to-br from-blue-50 to-cyan-50 rounded-xl">
              <Avatar className="h-20 w-20 border-4 border-white shadow-md">
                {company.logo_url ? (
                  <AvatarImage src={company.logo_url} alt={company.name} />
                ) : (
                  <AvatarFallback className="bg-linear-to-br from-blue-500 to-cyan-500 text-white text-xl font-bold">
                    {getInitials(company.name)}
                  </AvatarFallback>
                )}
              </Avatar>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{company.name}</h3>
                <Badge 
                  variant="outline" 
                  className={`${getStatusColor(company.verification_status)} font-medium px-3 py-1`}
                >
                  <span className="flex items-center gap-1.5">
                    {getStatusIcon(company.verification_status)}
                    <span className="capitalize">{company.verification_status}</span>
                  </span>
                </Badge>
              </div>
            </div>

            {/* Company Information */}
            <div className="grid grid-cols-2 gap-4">
              {/* Industry */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                  <Building2 className="h-4 w-4" />
                  <span>Industry</span>
                </div>
                <p className="text-gray-900 font-semibold">{company.industry}</p>
              </div>

              {/* Location */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                  <MapPin className="h-4 w-4" />
                  <span>Location</span>
                </div>
                <p className="text-gray-900 font-semibold">
                  {company.location_city && company.location_country
                    ? `${company.location_city}, ${company.location_country}`
                    : 'Not specified'}
                </p>
              </div>

              {/* Website */}
              {company.website_url && (
                <div className="col-span-2 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <Globe className="h-4 w-4" />
                    <span>Website</span>
                  </div>
                  <a
                    href={company.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
                  >
                    {company.website_url}
                  </a>
                </div>
              )}
            </div>

            {/* Description */}
            {company.description && (
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-2">About</h4>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700 leading-relaxed">{company.description}</p>
                </div>
              </div>
            )}

            {/* Timestamps */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              <div>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                  <Calendar className="h-4 w-4" />
                  <span>Created</span>
                </div>
                <p className="text-gray-700 font-medium">{formatDate(company.created_at)}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                  <Calendar className="h-4 w-4" />
                  <span>Last Updated</span>
                </div>
                <p className="text-gray-700 font-medium">{formatDate(company.updated_at)}</p>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
