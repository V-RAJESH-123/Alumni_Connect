import React, { useState } from 'react';
import axios from 'axios';

const IDCardDownload = ({ user }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleDownloadIDCard = async () => {
    setIsDownloading(true);
    try {
      const response = await axios.get('/api/alumni/id-card/download', {
        withCredentials: true,
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `alumni-id-card-${user?.login_id || 'unknown'}.html`);
      
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Error downloading ID card:', error);
      alert('Failed to download ID card. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePreviewIDCard = () => {
    const previewUrl = '/api/alumni/id-card/preview';
    window.open(previewUrl, '_blank', 'width=700,height=500,scrollbars=yes,resizable=yes');
  };

  if (!user) {
    return (
      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-6 shadow-lg animate-pulse">
        <div className="flex items-center justify-between">
          <div className="space-y-3">
            <div className="h-6 bg-gray-300 rounded w-48"></div>
            <div className="h-4 bg-gray-300 rounded w-64"></div>
          </div>
          <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 rounded-xl p-8 text-white shadow-2xl transform transition-all duration-300 hover:scale-[1.02] hover:shadow-3xl">
      {/* Animated background elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-y-16 translate-x-16 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-5 rounded-full translate-y-12 -translate-x-12 animate-bounce"></div>
      
      {/* Success notification */}
      {showSuccess && (
        <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-slide-in-right flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Downloaded!
        </div>
      )}

      <div className="relative z-10">
        {/* Header section */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              {/* Logo placeholder - replace with your institution logo */}
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg backdrop-blur-sm flex items-center justify-center overflow-hidden">
                <img 
                  src="/assets/GMR LOGO.jpg" 
                  alt="Institution Logo" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    // Fallback to icon if logo fails to load
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <svg className="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V4a2 2 0 114 0v2m-4 0a2 2 0 104 0m-4 0v2m4-2v2" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                Alumni ID Card
              </h3>
            </div>
            <p className="text-blue-100 text-lg leading-relaxed">
              Generate your personalized digital alumni identification card
            </p>
          </div>
          
          <div className="ml-6">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl animate-bounce">
                🎓
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* User info preview */}
        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4 mb-6 border border-white border-opacity-20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {user.name_of_the_alumni?.charAt(0) || 'A'}
            </div>
            <div>
              <h4 className="font-semibold text-lg">{user.name_of_the_alumni || 'Alumni Name'}</h4>
              <p className="text-blue-100 text-sm">ID: {user.login_id} • {user.branch} • Class of {user.passed}</p>
            </div>
          </div>
        </div>
        
        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handlePreviewIDCard}
            className="flex-1 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-3 border border-white border-opacity-30 hover:border-opacity-50 transform hover:scale-105"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Preview Card
          </button>
          
          <button
            onClick={handleDownloadIDCard}
            disabled={isDownloading}
            className="flex-1 bg-white text-indigo-600 hover:bg-gray-50 px-6 py-3 rounded-lg font-bold transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            {isDownloading ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download ID Card
              </>
            )}
          </button>
        </div>
        
        {/* Features list */}
        <div className="mt-6 p-4 bg-black bg-opacity-20 rounded-lg backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-5 h-5 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold text-yellow-300">Card Features</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-blue-100">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-300 rounded-full"></span>
              Personal & contact information
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-300 rounded-full"></span>
              Academic credentials
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-300 rounded-full"></span>
              Employment details
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-300 rounded-full"></span>
              Unique alumni ID
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IDCardDownload;
