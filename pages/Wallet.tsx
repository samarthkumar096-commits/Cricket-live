import React, { useState } from 'react';
import { User } from '../types';
import { BottomNav } from '../components/BottomNav';
import { AuthService } from '../services/authService';
import { AdBanner } from '../components/AdBanner';

interface WalletProps {
  user: User;
}

const Wallet: React.FC<WalletProps> = ({ user: initialUser }) => {
  const [user, setUser] = useState(initialUser);
  const [upi, setUpi] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const handleWithdraw = () => {
    const amt = parseInt(amount);
    if (!amt || amt < 50) {
        setMessage('Minimum withdrawal is 50 pts.');
        return;
    }
    if (!upi.includes('@')) {
        setMessage('Invalid UPI ID.');
        return;
    }

    const success = AuthService.requestWithdrawal(amt, upi);
    if (success) {
        setMessage('Request sent successfully!');
        setAmount('');
        setUser({ ...user, walletBalance: user.walletBalance - amt });
    } else {
        setMessage('Insufficient balance.');
    }
  };

  const shareText = `Use my code ${user.referralCode} to join CricLive Pro and earn 500 points! Download now.`;
  const shareLinks = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText)}`,
      telegram: `https://t.me/share/url?url=https://criclive.pro&text=${encodeURIComponent(shareText)}`
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 pb-20">
      <div className="bg-gray-800 p-6 rounded-b-3xl shadow-lg border-b border-gray-700">
         <h1 className="text-2xl font-bold text-white mb-2">My Wallet</h1>
         <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 shadow-xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20 text-6xl"><i className="fas fa-coins"></i></div>
            <p className="text-blue-100 text-sm">Total Balance</p>
            <h2 className="text-4xl font-bold mt-1">{user.walletBalance} <span className="text-lg">pts</span></h2>
         </div>
      </div>

      <div className="p-4 space-y-6">
         {/* Refer & Earn */}
         <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <h3 className="font-bold text-lg text-green-400 mb-2"><i className="fas fa-users mr-2"></i>Refer & Earn</h3>
            <p className="text-gray-400 text-sm mb-4">Invite friends and earn 100 points per install.</p>
            
            <div className="bg-gray-900 p-3 rounded-lg border border-dashed border-gray-600 flex justify-between items-center mb-4">
               <span className="font-mono text-xl tracking-widest text-white">{user.referralCode}</span>
               <button 
                onClick={() => navigator.clipboard.writeText(user.referralCode)}
                className="text-blue-400 text-sm font-bold uppercase">Copy</button>
            </div>

            <div className="flex gap-3">
               <a href={shareLinks.whatsapp} target="_blank" rel="noreferrer" className="flex-1 bg-green-600 text-white py-2 rounded-lg text-center font-bold shadow hover:bg-green-500">
                 <i className="fab fa-whatsapp mr-2"></i> WhatsApp
               </a>
               <a href={shareLinks.telegram} target="_blank" rel="noreferrer" className="flex-1 bg-blue-500 text-white py-2 rounded-lg text-center font-bold shadow hover:bg-blue-400">
                 <i className="fab fa-telegram mr-2"></i> Telegram
               </a>
            </div>
         </div>
         
         <AdBanner />

         {/* Withdrawal */}
         <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <h3 className="font-bold text-lg text-white mb-4"><i className="fas fa-money-bill-wave mr-2"></i>Withdraw Points</h3>
            {message && <div className={`p-2 mb-4 rounded text-sm ${message.includes('success') ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'}`}>{message}</div>}
            
            <div className="space-y-3">
                <div>
                   <label className="block text-xs text-gray-500 mb-1">UPI ID (GPay/PhonePe)</label>
                   <input 
                    type="text" 
                    value={upi}
                    onChange={e => setUpi(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white focus:border-blue-500 focus:outline-none"
                    placeholder="example@okaxis" 
                   />
                </div>
                <div>
                   <label className="block text-xs text-gray-500 mb-1">Points to Withdraw</label>
                   <input 
                    type="number" 
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white focus:border-blue-500 focus:outline-none"
                    placeholder="Min 50" 
                   />
                </div>
                <button 
                  onClick={handleWithdraw}
                  className="w-full bg-white text-gray-900 font-bold py-3 rounded-lg shadow mt-2 hover:bg-gray-100">
                  Submit Request
                </button>
            </div>
         </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default Wallet;