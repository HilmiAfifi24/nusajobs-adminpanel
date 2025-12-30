'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { GetAIScreeningResultsUseCase } from '@/src/core/application/use-cases/GetAIScreeningResultsUseCase';
import { AIScreeningResult } from '@/src/core/domain/entities/JobApplication';
import { 
  Brain,
  TrendingUp,
  Award,
  AlertCircle,
  CheckCircle,
  Sparkles,
  Target,
  ChevronRight
} from 'lucide-react';

interface ManageCandidatesProps {
  jobId: string;
  jobTitle: string;
}

export function ManageCandidates({ jobId, jobTitle }: ManageCandidatesProps) {
  const router = useRouter();
  const [screeningResults, setScreeningResults] = useState<AIScreeningResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadAIScreeningResults();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId]);

  const loadAIScreeningResults = async () => {
    try {
      setLoading(true);
      setError(null);
      const useCase = new GetAIScreeningResultsUseCase();
      const data = await useCase.execute(jobId);
      setScreeningResults(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load AI screening results');
    } finally {
      setLoading(false);
    }
  };

  const getRankColor = (ranking: number) => {
    if (ranking === 1) return 'from-yellow-400 to-yellow-600';
    if (ranking === 2) return 'from-gray-300 to-gray-500';
    if (ranking === 3) return 'from-orange-400 to-orange-600';
    return 'from-indigo-400 to-purple-600';
  };

  const getRankBadge = (ranking: number) => {
    if (ranking === 1) return '🥇';
    if (ranking === 2) return '🥈';
    if (ranking === 3) return '🥉';
    return `#${ranking}`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 75) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-orange-600 bg-orange-50 border-orange-200';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center space-y-4">
          <div className="relative">
            <Brain className="w-16 h-16 text-indigo-600 mx-auto animate-pulse" />
            <Sparkles className="w-6 h-6 text-yellow-500 absolute -top-1 -right-1 animate-spin" />
          </div>
          <p className="text-gray-600 font-medium">AI is analyzing candidates...</p>
        </div>
      </div>
    );
  }

  if (error) {
    // Check if job is not closed yet
    if (error === 'JOB_NOT_CLOSED') {
      return (
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-2xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />
            
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold">AI Screening Pending</h2>
                  <p className="text-orange-100">{jobTitle}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border-2 border-amber-200">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Close This Job to Enable AI Screening</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  AI-powered candidate screening is only available after a job posting is closed. 
                  Once you close this job, our AI will automatically:
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Analyze all candidate profiles and CVs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Rank candidates based on job requirements match</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Generate personalized interview questions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Provide detailed match reasoning for top candidates</span>
                  </li>
                </ul>
                <div className="bg-white rounded-xl p-4 border border-amber-200">
                  <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span className="font-semibold">Pro Tip:</span>
                  </p>
                  <p className="text-sm text-gray-700">
                    Close the job from the job management page when you&apos;re ready to stop accepting new applications and start the AI screening process.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Other errors
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center space-y-4 max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Error Loading AI Results</h3>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={loadAIScreeningResults}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!screeningResults || screeningResults.screenings.length === 0) {
    return (
      <div className="text-center py-20 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300">
        <Brain className="w-20 h-20 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No AI Screening Results Available</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          AI screening results will appear here once candidates have been evaluated for this position.
        </p>
      </div>
    );
  }

  // Sort by ranking
  const sortedCandidates = [...screeningResults.screenings].sort((a, b) => a.ranking - b.ranking);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Brain className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">AI Candidate Screening</h2>
              <p className="text-indigo-100">{jobTitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6 mt-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-5 h-5" />
                <span className="text-sm font-medium">Total Screened</span>
              </div>
              <div className="text-3xl font-bold">{sortedCandidates.length}</div>
            </div>
            
            {sortedCandidates.length > 0 && (
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
                <div className="flex items-center gap-2 mb-1">
                  <Award className="w-5 h-5" />
                  <span className="text-sm font-medium">Top Score</span>
                </div>
                <div className="text-3xl font-bold">{sortedCandidates[0].score.toFixed(1)}%</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Top Candidates */}
      {sortedCandidates.length > 0 && (
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-200">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-6 h-6 text-yellow-600" />
            <h3 className="text-xl font-bold text-gray-900">Top 3 Candidates</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {sortedCandidates.slice(0, 3).map((candidate) => (
              <div
                key={candidate.job_application_id}
                className="bg-white rounded-xl p-4 shadow-md hover:shadow-xl transition-all cursor-pointer group"
                onClick={() => router.push(`/dashboard/candidates/${candidate.job_application_id}`)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${getRankColor(candidate.ranking)} rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                    {getRankBadge(candidate.ranking)}
                  </div>
                  <div className={`px-3 py-1 rounded-lg border font-bold ${getScoreColor(candidate.score)}`}>
                    {candidate.score.toFixed(1)}%
                  </div>
                </div>
                <p className="text-xs text-gray-500 mb-1">Candidate ID</p>
                <p className="font-mono text-sm text-gray-900 truncate mb-2">
                  {candidate.candidate_id}
                </p>
                <div className="flex items-center gap-2 text-indigo-600 text-sm font-medium group-hover:gap-3 transition-all">
                  <span>View Details</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Candidates List */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-indigo-600" />
          All Candidates Ranked
        </h3>
        <div className="grid gap-4">
          {sortedCandidates.map((candidate) => (
            <div
              key={candidate.job_application_id}
              onClick={() => router.push(`/dashboard/candidates/${candidate.job_application_id}`)}
              className="bg-white rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-200 cursor-pointer group overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    {/* Rank Badge */}
                    <div className={`w-16 h-16 bg-gradient-to-br ${getRankColor(candidate.ranking)} rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                      {getRankBadge(candidate.ranking)}
                    </div>

                    {/* Candidate Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <p className="text-xs text-gray-500">Candidate ID</p>
                        <p className="font-mono text-sm text-gray-900">
                          {candidate.candidate_id.slice(0, 20)}...
                        </p>
                      </div>

                      {/* Match Reasons */}
                      {candidate.match_reasons && candidate.match_reasons.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {candidate.match_reasons.slice(0, 3).map((reason, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium"
                            >
                              <CheckCircle className="w-3 h-3" />
                              <span>{reason}</span>
                            </div>
                          ))}
                          {candidate.match_reasons.length > 3 && (
                            <div className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium">
                              +{candidate.match_reasons.length - 3} more
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Score and Action */}
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs text-gray-500 mb-1">Match Score</p>
                      <div className={`px-4 py-2 rounded-xl border-2 font-bold text-lg ${getScoreColor(candidate.score)}`}>
                        {candidate.score.toFixed(1)}%
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>

                {/* Score Bar */}
                <div className="mt-4 bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${
                      candidate.score >= 90
                        ? 'from-green-400 to-green-600'
                        : candidate.score >= 75
                        ? 'from-blue-400 to-blue-600'
                        : candidate.score >= 60
                        ? 'from-yellow-400 to-yellow-600'
                        : 'from-orange-400 to-orange-600'
                    } transition-all duration-1000 ease-out`}
                    style={{ width: `${candidate.score}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
