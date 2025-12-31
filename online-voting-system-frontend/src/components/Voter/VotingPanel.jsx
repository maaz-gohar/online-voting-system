import { useState, useEffect } from 'react';
import { candidateService } from '../../services/candidates';
import toast from 'react-hot-toast';
import LoadingSpinner from '../Common/LoadingSpinner';

const VotingPanel = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [voteConfirmed, setVoteConfirmed] = useState(false);

  useEffect(() => {
    checkVoteStatus();
    fetchCandidates();
  }, []);

  const checkVoteStatus = async () => {
    // Check with API if user has already voted
    try {
      // If you have an API endpoint to check vote status, use it here
      // const response = await voteService.checkVoteStatus();
      // setHasVoted(response.data.hasVoted);
      
      // For now, we'll just set it to false
      setHasVoted(false);
    } catch (error) {
      console.error('Error checking vote status:', error);
    }
  };

  const fetchCandidates = async () => {
    try {
      const response = await candidateService.getAll();
      setCandidates(response.data);
    } catch (error) {
      toast.error('Failed to fetch candidates');
      console.error('Fetch candidates error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCandidate = (candidateId) => {
    setSelectedCandidate(candidateId);
  };

  const confirmVote = async () => {
    if (!selectedCandidate) {
      toast.error('Please select a candidate');
      return;
    }

    setVoting(true);
    try {
      await candidateService.vote(selectedCandidate);
      
      // Mark as voted in state only (not localStorage)
      setHasVoted(true);
      setVoteConfirmed(true);
      
      toast.success('Your vote has been cast successfully!');
      
      // Refresh candidates to update vote counts
      fetchCandidates();
    } catch (error) {
      if (error.response?.status === 403) {
        toast.error('You have already voted');
        setHasVoted(true);
      } else {
        toast.error(error.response?.data?.message || 'Failed to cast vote. Please try again.');
      }
      console.error('Vote error:', error);
    } finally {
      setVoting(false);
    }
  };

  const resetSelection = () => {
    setSelectedCandidate(null);
    setVoteConfirmed(false);
    setHasVoted(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (hasVoted && !voteConfirmed) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          <div className="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">You Have Already Voted</h2>
          <p className="text-gray-600 mb-6">
            Thank you for participating in the election. Each voter can only cast one vote.
          </p>
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="font-medium text-gray-900 mb-2">Voting Rules</h3>
            <ul className="text-sm text-gray-600 space-y-1 text-left">
              <li>• One vote per registered voter</li>
              <li>• Votes cannot be changed once submitted</li>
              <li>• Voting is anonymous and secure</li>
              <li>• Results will be announced after voting ends</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (voteConfirmed) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          <div className="mx-auto h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Vote Successfully Cast!</h2>
          <p className="text-lg text-gray-600 mb-6">
            Thank you for participating in the democratic process.
          </p>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
            <h3 className="font-medium text-green-800 mb-3">Your Vote Summary</h3>
            <div className="flex items-center justify-center">
              <div className="h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-primary-600 font-bold text-lg">
                  {candidates.find(c => c.id === selectedCandidate)?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="text-left">
                <p className="text-lg font-medium text-gray-900">
                  {candidates.find(c => c.id === selectedCandidate)?.name}
                </p>
                <p className="text-sm text-gray-600">
                  {candidates.find(c => c.id === selectedCandidate)?.position || 'General Position'}
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-600">
              Your vote has been recorded securely and anonymously.
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => window.location.href = '/voter/results'}
                className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition duration-200"
              >
                View Live Results
              </button>
              <button
                onClick={resetSelection}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition duration-200"
              >
                Cast Another Vote (Test)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Cast Your Vote</h1>
        <p className="text-gray-600">
          Select your preferred candidate. You can only vote once.
        </p>
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4 inline-block">
          <div className="flex items-center text-blue-800">
            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium">Your vote is anonymous and secure</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Candidates List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Available Candidates</h2>
              <p className="mt-1 text-sm text-gray-600">Select one candidate to vote for</p>
            </div>
            
            {candidates.length === 0 ? (
              <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">No candidates available</h3>
                <p className="mt-1 text-sm text-gray-500">Candidates will be added by the election committee.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {candidates.map((candidate) => (
                  <div
                    key={candidate.id}
                    className={`p-6 hover:bg-gray-50 cursor-pointer transition duration-200 ${
                      selectedCandidate === candidate.id ? 'bg-primary-50 border-l-4 border-primary-500' : ''
                    }`}
                    onClick={() => handleSelectCandidate(candidate.id)}
                  >
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                          selectedCandidate === candidate.id ? 'bg-primary-100' : 'bg-gray-100'
                        }`}>
                          <span className={`text-lg font-semibold ${
                            selectedCandidate === candidate.id ? 'text-primary-600' : 'text-gray-600'
                          }`}>
                            {candidate.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4 flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">
                              {candidate.name}
                              {selectedCandidate === candidate.id && (
                                <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                  Selected
                                </span>
                              )}
                            </h3>
                            <p className="text-sm text-gray-600">{candidate.email || 'No email provided'}</p>
                          </div>
                          <div className="flex items-center">
                            <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center ${
                              selectedCandidate === candidate.id
                                ? 'border-primary-500 bg-primary-500'
                                : 'border-gray-300'
                            }`}>
                              {selectedCandidate === candidate.id && (
                                <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-3 flex flex-wrap gap-2">
                          {candidate.position && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {candidate.position}
                            </span>
                          )}
                          {candidate.party && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                              {candidate.party}
                            </span>
                          )}
                        </div>
                        
                        {candidate.bio && (
                          <p className="mt-3 text-sm text-gray-600 line-clamp-2">
                            {candidate.bio}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Voting Summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Your Selection</h3>
            
            {selectedCandidate ? (
              <div>
                <div className="flex items-center mb-4">
                  <div className="h-16 w-16 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-primary-600 font-bold text-xl">
                      {candidates.find(c => c.id === selectedCandidate)?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-900">
                      {candidates.find(c => c.id === selectedCandidate)?.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {candidates.find(c => c.id === selectedCandidate)?.position || 'General Position'}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Party:</span>
                    <span className="font-medium text-gray-900">
                      {candidates.find(c => c.id === selectedCandidate)?.party || 'Independent'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-medium text-green-600">Ready to Vote</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h4 className="mt-2 text-sm font-medium text-gray-900">No candidate selected</h4>
                <p className="mt-1 text-sm text-gray-500">Select a candidate from the list</p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Voting Instructions</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-gray-600">Select one candidate</span>
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-gray-600">Review your selection</span>
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-gray-600">Click "Cast Vote" to submit</span>
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-yellow-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.698-.833-2.464 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <span className="text-sm text-gray-600">You cannot change your vote after submission</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="space-y-4">
              <button
                onClick={confirmVote}
                disabled={!selectedCandidate || voting}
                className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {voting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing Vote...
                  </>
                ) : 'Cast Your Vote'}
              </button>
              
              {selectedCandidate && (
                <button
                  onClick={() => setSelectedCandidate(null)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition duration-200"
                >
                  Change Selection
                </button>
              )}
            </div>
            
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex">
                <svg className="h-5 w-5 text-yellow-400 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.698-.833-2.464 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <p className="text-sm text-yellow-800">
                  Once submitted, your vote cannot be changed or revoked.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VotingPanel;