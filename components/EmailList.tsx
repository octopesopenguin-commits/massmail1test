
import React from 'react';

interface EmailListProps {
  emails: string[];
}

export const EmailList: React.FC<EmailListProps> = ({ emails }) => {
  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
        Found {emails.length} Emails
      </h3>
      <div className="max-h-60 overflow-y-auto bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
        <ul className="space-y-2">
          {emails.map((email, index) => (
            <li key={index} className="text-sm text-gray-800 dark:text-gray-200 truncate">
              {email}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
