
import React from 'react';
import type { SendStatus } from '../App';

interface StatusBarProps {
  status: SendStatus;
  message: string;
}

const statusConfig = {
    idle: {
        icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
        color: 'text-gray-500 dark:text-gray-400',
        bgColor: 'bg-gray-100 dark:bg-gray-700',
    },
    parsing: {
        icon: null, // Loader
        color: 'text-blue-500 dark:text-blue-400',
        bgColor: 'bg-blue-100 dark:bg-blue-900/20',
    },
    ready: {
        icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        color: 'text-blue-500 dark:text-blue-400',
        bgColor: 'bg-blue-100 dark:bg-blue-900/20',
    },
    sending: {
        icon: null, // Loader
        color: 'text-blue-500 dark:text-blue-400',
        bgColor: 'bg-blue-100 dark:bg-blue-900/20',
    },
    success: {
        icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        color: 'text-green-500 dark:text-green-400',
        bgColor: 'bg-green-100 dark:bg-green-900/20',
    },
    error: {
        icon: 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z',
        color: 'text-red-500 dark:text-red-400',
        bgColor: 'bg-red-100 dark:bg-red-900/20',
    }
};

const Loader: React.FC = () => (
    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export const StatusBar: React.FC<StatusBarProps> = ({ status, message }) => {
  const { icon, color, bgColor } = statusConfig[status];
  const isLoading = status === 'sending' || status === 'parsing';

  return (
    <div className={`flex items-center p-4 rounded-lg ${bgColor} transition-colors duration-300`}>
      <div className={`flex-shrink-0 w-6 h-6 ${color}`}>
        {isLoading ? <Loader /> : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon!}></path>
            </svg>
        )}
      </div>
      <div className="ml-3">
        <p className={`text-sm font-medium ${color}`}>{message}</p>
      </div>
    </div>
  );
};
