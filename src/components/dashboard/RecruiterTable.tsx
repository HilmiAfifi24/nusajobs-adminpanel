'use client';

import React, { useState } from 'react';
import { Recruiter } from '@/src/core/domain/entities/Recruiter';
import { RecruiterPermissions } from '@/src/core/domain/entities/RecruiterDetails';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/src/components/ui/table';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';
import { Avatar, AvatarFallback } from '@/src/components/ui/avatar';
import { MoreVertical, Mail, Building2, User, Shield } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/src/components/ui/dropdown-menu';
import { ViewRecruiterDetailsModal } from './ViewRecruiterDetailsModal';
import { EditPermissionsModal } from './EditPermissionsModal';
import { DeactivateRecruiterDialog } from './DeactivateRecruiterDialog';

interface RecruiterTableProps {
  recruiters: Recruiter[];
  isLoading?: boolean;
  onRefresh?: () => void;
}

export function RecruiterTable({ recruiters, isLoading, onRefresh }: RecruiterTableProps) {
  const [viewDetailsModal, setViewDetailsModal] = useState<{ open: boolean; recruiterId: string | null }>({
    open: false,
    recruiterId: null,
  });
  
  const [editPermissionsModal, setEditPermissionsModal] = useState<{
    open: boolean;
    recruiterId: string | null;
    recruiterName: string;
    permissions: RecruiterPermissions | null;
  }>({
    open: false,
    recruiterId: null,
    recruiterName: '',
    permissions: null,
  });
  
  const [deactivateDialog, setDeactivateDialog] = useState<{
    open: boolean;
    recruiterId: string | null;
    recruiterName: string;
    recruiterEmail: string;
  }>({
    open: false,
    recruiterId: null,
    recruiterName: '',
    recruiterEmail: '',
  });

  const handleViewDetails = (recruiterId: string) => {
    setViewDetailsModal({ open: true, recruiterId });
  };

  const handleEditPermissions = (recruiter: Recruiter) => {
    setEditPermissionsModal({
      open: true,
      recruiterId: recruiter.id,
      recruiterName: recruiter.name,
      permissions: {
        canPostJobs: true,
        canEditJobs: true,
        canDeleteJobs: false,
        canViewApplications: true,
        canRespondToApplications: true,
        canAccessAnalytics: false,
      },
    });
  };

  const handleDeactivate = (recruiter: Recruiter) => {
    setDeactivateDialog({
      open: true,
      recruiterId: recruiter.id,
      recruiterName: recruiter.name,
      recruiterEmail: recruiter.email,
    });
  };

  const handleSuccess = () => {
    if (onRefresh) {
      onRefresh();
    }
  };
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-lg border animate-pulse">
            <div className="h-12 w-12 bg-gray-200 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/4" />
              <div className="h-3 bg-gray-200 rounded w-1/3" />
            </div>
            <div className="h-8 w-24 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (recruiters.length === 0) {
    return (
      <div className="text-center py-16 px-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
          <User className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No recruiters found</h3>
        <p className="text-gray-500 text-sm max-w-sm mx-auto">
          No recruiters match your search criteria. Try adjusting your filters or create a new recruiter.
        </p>
      </div>
    );
  }

  const getInitials = (name: string) => {
    if (name === 'N/A') return 'NA';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (id: string) => {
    const colors = [
      'bg-gradient-to-br from-blue-500 to-cyan-500',
      'bg-gradient-to-br from-purple-500 to-pink-500',
      'bg-gradient-to-br from-orange-500 to-red-500',
      'bg-gradient-to-br from-green-500 to-emerald-500',
      'bg-gradient-to-br from-indigo-500 to-blue-500',
    ];
    const index = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
    return colors[index];
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50/50 hover:bg-gray-50/50">
            <TableHead className="font-semibold text-gray-700 w-87.5">Recruiter</TableHead>
            <TableHead className="font-semibold text-gray-700">Company</TableHead>
            <TableHead className="font-semibold text-gray-700">Status</TableHead>
            <TableHead className="font-semibold text-gray-700 w-25 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {recruiters.map((recruiter, index) => (
            <TableRow 
              key={recruiter.id}
              className="hover:bg-gray-50/50 transition-colors group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className={`h-11 w-11 border-2 border-white shadow-sm ${getAvatarColor(recruiter.id)}`}>
                    <AvatarFallback className="text-white font-semibold text-sm">
                      {getInitials(recruiter.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900">
                      {recruiter.name === 'N/A' ? (
                        <span className="text-gray-400 italic font-normal">No name provided</span>
                      ) : (
                        recruiter.name
                      )}
                    </span>
                    <div className="flex items-center gap-1.5 text-sm text-gray-500">
                      <Mail className="h-3.5 w-3.5" />
                      <span className="hover:text-blue-600 transition-colors">{recruiter.email}</span>
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-gray-100 group-hover:bg-gray-200 transition-colors">
                    <Building2 className="h-4 w-4 text-gray-600" />
                  </div>
                  <span className="font-medium text-gray-700">{recruiter.companyName}</span>
                </div>
              </TableCell>
              <TableCell>
                {recruiter.isActive ? (
                  <Badge 
                    variant="outline" 
                    className="bg-linear-to-r from-green-50 to-emerald-50 text-green-700 border-green-200 font-medium px-3 py-1 shadow-sm"
                  >
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse" />
                    Active
                  </Badge>
                ) : (
                  <Badge 
                    variant="outline" 
                    className="bg-linear-to-r from-red-50 to-rose-50 text-red-700 border-red-200 font-medium px-3 py-1 shadow-sm"
                  >
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 mr-2" />
                    Inactive
                  </Badge>
                )}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-100"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem className="cursor-pointer" onClick={() => handleViewDetails(recruiter.id)}>
                      <User className="h-4 w-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer" onClick={() => handleEditPermissions(recruiter)}>
                      <Shield className="h-4 w-4 mr-2" />
                      Edit Permissions
                    </DropdownMenuItem>
                    {recruiter.isActive && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          className="text-red-600 cursor-pointer focus:text-red-600"
                          onClick={() => handleDeactivate(recruiter)}
                        >
                          <span className="flex items-center">
                            <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                            </svg>
                            Deactivate
                          </span>
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Modals */}
      <ViewRecruiterDetailsModal
        isOpen={viewDetailsModal.open}
        onClose={() => setViewDetailsModal({ open: false, recruiterId: null })}
        recruiterId={viewDetailsModal.recruiterId}
      />

      <EditPermissionsModal
        isOpen={editPermissionsModal.open}
        onClose={() => setEditPermissionsModal({ open: false, recruiterId: null, recruiterName: '', permissions: null })}
        recruiterId={editPermissionsModal.recruiterId}
        recruiterName={editPermissionsModal.recruiterName}
        currentPermissions={editPermissionsModal.permissions}
        onSuccess={handleSuccess}
      />

      <DeactivateRecruiterDialog
        isOpen={deactivateDialog.open}
        onClose={() => setDeactivateDialog({ open: false, recruiterId: null, recruiterName: '', recruiterEmail: '' })}
        recruiterId={deactivateDialog.recruiterId}
        recruiterName={deactivateDialog.recruiterName}
        recruiterEmail={deactivateDialog.recruiterEmail}
        onSuccess={handleSuccess}
      />
    </div>
  );
}
