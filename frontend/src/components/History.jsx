import { useEffect, useState } from 'react';
import API from '../api/api';

export default function History() {
  const [records, setRecords] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    setLoading(true);
    API.get('/bmi/history')
      .then(r=>setRecords(r.data))
      .catch(err=> {
        setError(err?.response?.data?.msg || 'Please login to see your history');
      })
      .finally(() => setLoading(false));
  },[]);

  const getBMIColor = (bmi) => {
    if (bmi < 18.5) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (bmi < 25) return 'text-green-600 bg-green-50 border-green-200';
    if (bmi < 30) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  };

  if (loading) {
    return (
      <div className="glass-effect p-8 rounded-2xl shadow-xl">
        <div className="flex items-center justify-center space-x-2">
          <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-600">Loading your history...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-effect p-8 rounded-2xl shadow-xl border-2 border-red-200 bg-red-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <p className="text-red-600 font-medium">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect p-4 sm:p-6 lg:p-8 rounded-2xl shadow-xl card-hover">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="text-lg sm:text-xl font-bold gradient-text">Your BMI History</h3>
        <div className="text-xs sm:text-sm text-gray-500">
          {records.length} record{records.length !== 1 ? 's' : ''}
        </div>
      </div>
      
      {records.length === 0 ? (
        <div className="text-center py-6 sm:py-8">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <p className="text-sm sm:text-base text-gray-600 mb-2">No BMI records yet</p>
          <p className="text-xs sm:text-sm text-gray-500">Calculate your first BMI to start tracking your health journey!</p>
        </div>
      ) : (
        <div className="space-y-3 sm:space-y-4 max-h-80 sm:max-h-96 overflow-y-auto">
          {records.map((record, index) => {
            const { date, time } = formatDate(record.createdAt);
            return (
              <div key={record._id} className="bg-white rounded-xl p-3 sm:p-4 border border-gray-100 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center justify-between mb-2 sm:mb-0">
                  <div className="flex items-center space-x-2 sm:space-x-4">
                    <div className="text-lg sm:text-2xl font-bold text-gray-400">#{records.length - index}</div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-gray-900 text-sm sm:text-base truncate">{date}</div>
                      <div className="text-xs sm:text-sm text-gray-500">{time}</div>
                    </div>
                  </div>
                  
                  <div className="text-right flex-shrink-0">
                    <div className="text-lg sm:text-2xl font-bold text-gray-900">{record.bmi}</div>
                    <div className={`inline-block px-2 sm:px-3 py-1 rounded-full text-xs font-semibold border ${getBMIColor(record.bmi)}`}>
                      {record.category}
                    </div>
                  </div>
                </div>
                
                <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-100">
                  <div className="grid grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                    <div>
                      <span className="text-gray-500">Weight:</span>
                      <span className="ml-1 sm:ml-2 font-medium">{record.weightKg} kg</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Height:</span>
                      <span className="ml-1 sm:ml-2 font-medium">{record.heightCm} cm</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
