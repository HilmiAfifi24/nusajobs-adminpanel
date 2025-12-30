"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { container } from "@/src/infrastructure/di/container";
import { Job } from "@/src/core/domain/entities/Job";
import { useAuth } from "@/src/presentation/context/AuthContext";
import { getCompanyIdFromStorage } from "@/src/lib/userUtils";
import {
  fetchRecruiterCompanyId,
  getUserIdFromToken,
} from "@/src/lib/companyService";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Skeleton } from "@/src/components/ui/skeleton";
import {
  PlusCircle,
  Briefcase,
  Calendar,
  Users,
  Trash2,
  Eye,
  AlertCircle,
  TrendingUp,
  Clock,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/src/components/ui/alert-dialog";
import { toast } from "sonner";

// Add animation styles
if (typeof window !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  if (!document.head.querySelector("style[data-job-animations]")) {
    style.setAttribute("data-job-animations", "true");
    document.head.appendChild(style);
  }
}

export default function JobsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteJobId, setDeleteJobId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      loadJobs();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const loadJobs = async () => {
    if (!user) return;

    try {
      setIsLoading(true);

      // Get company_id from localStorage
      let companyId = getCompanyIdFromStorage();

      // If not in localStorage, try to fetch from backend
      if (!companyId) {
        console.log(
          "Company ID not found in storage, fetching from backend..."
        );
        companyId = await fetchRecruiterCompanyId();

        // If we got it, update localStorage
        if (companyId) {
          const userStr = localStorage.getItem("user");
          if (userStr) {
            const userData = JSON.parse(userStr);
            userData.company_id = companyId;
            localStorage.setItem("user", JSON.stringify(userData));
            console.log("Updated localStorage with company_id:", companyId);
          }
        }
      }

      // If still no company_id, fetch all jobs and find the ones belonging to this recruiter
      if (!companyId) {
        console.log("Trying to fetch jobs and filter by recruiter_id...");
        const userId = getUserIdFromToken();
        console.log("Current user ID from token:", userId);

        const allJobs = await container.getJobsUseCase.execute("", 0, 100);

        if (allJobs.length > 0 && userId) {
          // Filter jobs by recruiter_id (which matches userId)
          const myJobs = allJobs.filter((job) => job.recruiter_id === userId);
          console.log("Jobs belonging to this recruiter:", myJobs.length);

          if (myJobs.length > 0) {
            // Get company_id from first of my jobs
            companyId = myJobs[0].company_id;
            console.log("Got company_id from my job:", companyId);

            // Save to localStorage
            const userStr = localStorage.getItem("user");
            if (userStr && companyId) {
              const userData = JSON.parse(userStr);
              userData.company_id = companyId;
              localStorage.setItem("user", JSON.stringify(userData));
            }

            setJobs(myJobs);
            setIsLoading(false);
            return;
          }
        }

        // No jobs exist yet for this recruiter - this is OK for new recruiters
        console.log("No jobs found for this recruiter");
        setJobs([]);
        setIsLoading(false);
        return;
      }

      console.log("Fetching jobs for company_id:", companyId);
      const fetchedJobs = await container.getJobsUseCase.execute(
        companyId || "",
        0,
        50
      );
      console.log("Fetched jobs:", fetchedJobs);
      setJobs(fetchedJobs);

      if (fetchedJobs.length === 0) {
        console.log("No jobs found, this is OK for new recruiters");
      }
    } catch (error: any) {
      console.error("Failed to load jobs:", error);
      toast.error(error.message || "Failed to load jobs");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteJob = async () => {
    if (!deleteJobId) return;

    try {
      await container.deleteJobUseCase.execute(deleteJobId);
      toast.success("Job deleted successfully");
      setJobs(jobs.filter((job) => job.id !== deleteJobId));
      setDeleteJobId(null);
    } catch (error: any) {
      console.error("Failed to delete job:", error);
      toast.error(error.message || "Failed to delete job");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const truncateText = (text: string, maxLength: number = 150) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
        <div className="container mx-auto py-10 px-4 max-w-7xl">
          <div className="flex justify-between items-center mb-10">
            <Skeleton className="h-12 w-64" />
            <Skeleton className="h-12 w-40" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="border-none shadow-md">
                <CardContent className="pt-6">
                  <Skeleton className="h-24 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="border-none shadow-lg">
                <CardHeader>
                  <Skeleton className="h-8 w-3/4 mb-3" />
                  <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-24 w-full mb-4" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      <div className="container mx-auto py-10 px-4 max-w-7xl">
        {/* Header with Glassmorphism Effect */}
        <div className="mb-10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-purple-600 rounded-2xl blur-lg opacity-70 animate-pulse"></div>
                <div className="relative p-4 bg-linear-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
                  <Briefcase className="h-10 w-10 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Job Positions
                </h1>
                <p className="text-gray-600 mt-2 text-lg">
                  Manage and track all your job openings
                </p>
              </div>
            </div>
            {user?.role === "recruiter" && (
              <Button
                onClick={() => router.push("/dashboard/jobs/new")}
                size="lg"
                className="group relative overflow-hidden bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-6 text-lg rounded-xl"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <PlusCircle className="h-6 w-6 group-hover:rotate-90 transition-transform duration-300" />
                  Post New Job
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
            )}
          </div>
        </div>

        {/* Stats Cards with Enhanced Design */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Total Jobs Card */}
          <Card className="group relative overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 bg-linear-to-br from-blue-500 to-blue-600 text-white transform hover:scale-105">
            <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardContent className="pt-8 pb-8 relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-semibold mb-2 uppercase tracking-wide">
                    Total Jobs
                  </p>
                  <p className="text-5xl font-bold mb-1">{jobs.length}</p>
                  <p className="text-blue-100 text-sm flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />
                    All positions
                  </p>
                </div>
                <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <Briefcase className="h-12 w-12" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Open Positions Card */}
          <Card className="group relative overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 bg-linear-to-br from-green-500 to-emerald-600 text-white transform hover:scale-105">
            <div className="absolute inset-0 bg-linear-to-br from-green-400 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardContent className="pt-8 pb-8 relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-semibold mb-2 uppercase tracking-wide">
                    Open Positions
                  </p>
                  <p className="text-5xl font-bold mb-1">
                    {jobs.filter((j) => j.status === "open").length}
                  </p>
                  <p className="text-green-100 text-sm flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    Accepting applications
                  </p>
                </div>
                <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <Users className="h-12 w-12" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Closed Jobs Card */}
          <Card className="group relative overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 bg-linear-to-br from-gray-500 to-slate-600 text-white transform hover:scale-105">
            <div className="absolute inset-0 bg-linear-to-br from-gray-400 to-slate-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardContent className="pt-8 pb-8 relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-100 text-sm font-semibold mb-2 uppercase tracking-wide">
                    Closed
                  </p>
                  <p className="text-5xl font-bold mb-1">
                    {jobs.filter((j) => j.status === "closed").length}
                  </p>
                  <p className="text-gray-100 text-sm flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    No longer active
                  </p>
                </div>
                <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <Calendar className="h-12 w-12" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Jobs List */}
        {jobs.length === 0 ? (
          <Card className="border-none shadow-2xl bg-white/80 backdrop-blur-xl">
            <CardContent className="p-16">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-purple-600 rounded-full blur-2xl opacity-30"></div>
                  <div className="relative p-6 bg-linear-to-br from-blue-100 to-purple-100 rounded-full">
                    <AlertCircle className="h-20 w-20 text-blue-600" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-3">
                  No jobs yet
                </h3>
                <p className="text-gray-600 text-lg mb-8 max-w-md">
                  Get started by creating your first job posting and start
                  attracting top talent
                </p>
                <Button
                  onClick={() => router.push("/dashboard/jobs/new")}
                  size="lg"
                  className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 px-8 py-6 text-lg"
                >
                  <PlusCircle className="h-6 w-6 mr-2" />
                  Create First Job
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job, index) => (
              <Card
                key={job.id}
                className="group relative overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 bg-white/90 backdrop-blur-sm transform hover:-translate-y-2"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: "fadeInUp 0.6s ease-out forwards",
                  opacity: 0,
                }}
              >
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-linear-to-br from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                <div className="absolute inset-0.5 bg-white rounded-xl"></div>

                <div className="relative z-10">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <CardTitle className="text-2xl mb-3 font-bold bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent line-clamp-2 group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                          {job.title}
                        </CardTitle>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge
                            variant={
                              job.status === "open" ? "default" : "secondary"
                            }
                            className={`px-3 py-1 text-xs font-semibold ${
                              job.status === "open"
                                ? "bg-linear-to-r from-green-500 to-emerald-600 text-white border-none"
                                : "bg-linear-to-r from-gray-400 to-slate-500 text-white border-none"
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full mr-2 ${
                                job.status === "open"
                                  ? "bg-white"
                                  : "bg-gray-200"
                              } animate-pulse`}
                            ></span>
                            {job.status === "open" ? "Open" : "Closed"}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="px-3 py-1 text-xs font-semibold border-2 border-purple-200 text-purple-700 bg-purple-50"
                          >
                            <Users className="h-3 w-3 mr-1" />
                            Top {job.top_k}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pb-4">
                    <CardDescription className="text-sm mb-4 line-clamp-3 text-gray-600 leading-relaxed">
                      {/* (job.description || '') memastikan ada string sebelum .replace() dipanggil */}
                      {truncateText(
                        (job.description || "").replace(/[#*`]/g, ""),
                        150
                      )}
                    </CardDescription>

                    <div className="space-y-2">
                      <div className="flex items-center text-xs text-gray-500 gap-2 bg-gray-50 rounded-lg p-2">
                        <Calendar className="h-4 w-4 text-blue-500" />
                        <span className="font-medium">Posted:</span>
                        <span>{formatDate(job.created_at)}</span>
                      </div>

                      {job.closed_at && (
                        <div className="flex items-center text-xs text-red-500 gap-2 bg-red-50 rounded-lg p-2">
                          <Clock className="h-4 w-4" />
                          <span className="font-medium">Closed:</span>
                          <span>{formatDate(job.closed_at)}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>

                  <CardFooter className="flex gap-2 pt-4 border-t border-gray-100">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 group/btn hover:bg-linear-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white hover:border-transparent transition-all duration-300"
                      onClick={() => router.push(`/dashboard/jobs/${job.id}`)}
                    >
                      <Eye className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                      View Details
                    </Button>
                    {user?.role === "recruiter" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="group/btn hover:bg-linear-to-r hover:from-red-500 hover:to-pink-500 hover:text-white hover:border-transparent transition-all duration-300"
                        onClick={() => setDeleteJobId(job.id)}
                      >
                        <Trash2 className="h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                      </Button>
                    )}
                  </CardFooter>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Delete Confirmation Dialog */}
        <AlertDialog
          open={!!deleteJobId}
          onOpenChange={() => setDeleteJobId(null)}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the
                job posting and all associated data.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteJob}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
