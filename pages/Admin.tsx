import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthService } from '../services/authService';
import { WithdrawalRequest } from '../types';

const Admin: React.FC = () => {
  const [requests, setRequests] = useState<WithdrawalRequest[]>([]);

  useEffect(() => {
    // Poll for updates in this mock environment
    const interval = setInterval(() => {
        setRequests([...AuthService.getWithdrawals()]);
    }, 1000);
    setRequests([...AuthService.getWithdrawals()]);
    return () => clearInterval(interval);
  }, []);

  const handleApprove = (id: string) => {
    AuthService.approveWithdrawal(id);
    setRequests([...AuthService.getWithdrawals()]);
  };

  const handleReject = (id: string) => {
    AuthService.rejectWithdrawal(id);
    setRequests([...AuthService.getWithdrawals()]);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-yellow-500">Admin Panel</h1>
        <Link to="/" className="text-sm bg-gray-800 px-3 py-1 rounded">Back to App</Link>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
         <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-gray-400 text-xs uppercase">Total Users</div>
            <div className="text-2xl font-bold">1,240</div>
         </div>
         <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-gray-400 text-xs uppercase">Pending Payouts</div>
            <div className="text-2xl font-bold text-yellow-400">
                {requests.filter(r => r.status === 'PENDING').length}
            </div>
         </div>
      </div>

      <h2 className="text-lg font-bold mb-4">Withdrawal Requests</h2>
      <div className="space-y-3">
        {requests.length === 0 && <p className="text-gray-500">No requests found.</p>}
        {requests.map(req => (
          <div key={req.id} className="bg-gray-800 border border-gray-700 rounded-lg p-4">
             <div className="flex justify-between items-start mb-2">
                <div>
                   <h3 className="font-bold">{req.userName}</h3>
                   <p className="text-xs text-gray-400 font-mono">UPI: {req.upiId}</p>
                   <p className="text-xs text-gray-500 mt-1">{new Date(req.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                   <div className="text-xl font-bold text-blue-400">{req.amount} pts</div>
                   <div className={`text-xs font-bold px-2 py-0.5 rounded mt-1 inline-block
                      ${req.status === 'PENDING' ? 'bg-yellow-900 text-yellow-200' : 
                        req.status === 'APPROVED' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'}`}>
                      {req.status}
                   </div>
                </div>
             </div>
             
             {req.status === 'PENDING' && (
               <div className="flex gap-2 mt-3 pt-3 border-t border-gray-700">
                  <button onClick={() => handleApprove(req.id)} className="flex-1 bg-green-700 hover:bg-green-600 py-1.5 rounded text-sm font-bold">Approve</button>
                  <button onClick={() => handleReject(req.id)} className="flex-1 bg-red-700 hover:bg-red-600 py-1.5 rounded text-sm font-bold">Reject</button>
               </div>
             )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;