
import React from 'react';

export const SecurityWarning: React.FC = () => {
    return (
        <div className="p-4 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-400 dark:border-yellow-600">
            <div className="flex">
                <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-yellow-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                </div>
                <div className="ml-3">
                    <h3 className="text-sm font-semibold text-yellow-800 dark:text-yellow-300">Important: This is a Simulation</h3>
                    <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-200 space-y-2">
                        <p>
                           1. <strong className="font-semibold">Security:</strong> API keys (like for SendGrid) must <strong className="font-semibold">never</strong> be used in frontend code. They would be visible to anyone, leading to misuse of your account.
                        </p>
                        <p>
                           2. <strong className="font-semibold">Technical:</strong> For security, APIs like SendGrid block direct requests from web browsers (due to CORS policy). A real application <strong className="font-semibold">must</strong> use a backend server to handle sending emails securely.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
