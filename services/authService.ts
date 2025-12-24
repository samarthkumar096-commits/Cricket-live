import { User, WithdrawalRequest } from '../types';

const MOCK_USER: User = {
  id: 'u123',
  name: 'Demo User',
  email: 'user@example.com',
  walletBalance: 250,
  referralCode: 'CRIC500',
  isAdmin: false,
};

let currentUser: User | null = null;
let withdrawals: WithdrawalRequest[] = [
    { id: 'w1', userId: 'u999', userName: 'John Doe', amount: 500, upiId: 'john@upi', status: 'PENDING', date: new Date().toISOString() }
];

export const AuthService = {
  login: async (): Promise<User> => {
    // Simulate API delay
    await new Promise(r => setTimeout(r, 800));
    currentUser = MOCK_USER;
    localStorage.setItem('cric_user', JSON.stringify(currentUser));
    return currentUser;
  },

  adminLogin: async (): Promise<User> => {
     await new Promise(r => setTimeout(r, 800));
     currentUser = { ...MOCK_USER, id: 'admin1', name: 'Admin', isAdmin: true };
     localStorage.setItem('cric_user', JSON.stringify(currentUser));
     return currentUser;
  },

  logout: () => {
    currentUser = null;
    localStorage.removeItem('cric_user');
  },

  getUser: (): User | null => {
    if (!currentUser) {
      const stored = localStorage.getItem('cric_user');
      if (stored) currentUser = JSON.parse(stored);
    }
    return currentUser;
  },

  requestWithdrawal: (amount: number, upiId: string): boolean => {
    if (!currentUser || currentUser.walletBalance < amount) return false;
    
    currentUser.walletBalance -= amount;
    withdrawals.push({
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      userName: currentUser.name,
      amount,
      upiId,
      status: 'PENDING',
      date: new Date().toISOString()
    });
    localStorage.setItem('cric_user', JSON.stringify(currentUser));
    return true;
  },

  // Admin functions
  getWithdrawals: (): WithdrawalRequest[] => {
    return withdrawals;
  },

  approveWithdrawal: (id: string) => {
    const w = withdrawals.find(x => x.id === id);
    if (w) w.status = 'APPROVED';
  },
  
  rejectWithdrawal: (id: string) => {
    const w = withdrawals.find(x => x.id === id);
    if (w) w.status = 'REJECTED';
  }
};