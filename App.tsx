
import React, { useState, useCallback } from 'react';
import { FileUpload } from './components/FileUpload';
import { EmailList } from './components/EmailList';
import { StatusBar } from './components/StatusBar';
import { simulateMassEmailSend } from './services/emailService';
import { SecurityWarning } from './components/SecurityWarning';

// TypeScript declaration for the XLSX library loaded from CDN
declare var XLSX: any;

export type SendStatus = 'idle' | 'parsing' | 'ready' | 'sending' | 'success' | 'error';

export default function App() {
  const [emails, setEmails] = useState<string[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<SendStatus>('idle');
  const [message, setMessage] = useState<string>('Please upload an Excel file to begin.');

  const parseExcelFile = useCallback(async (selectedFile: File) => {
    setStatus('parsing');
    setMessage('Parsing Excel file...');
    setFile(selectedFile);
    setEmails([]);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = event.target?.result;
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        const extractedEmails = new Set<string>();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        jsonData.forEach(row => {
          if (Array.isArray(row)) {
            row.forEach(cell => {
              if (typeof cell === 'string' && emailRegex.test(cell)) {
                extractedEmails.add(cell.toLowerCase());
              }
            });
          }
        });

        const uniqueEmails = Array.from(extractedEmails);

        if (uniqueEmails.length > 0) {
          setEmails(uniqueEmails);
          setStatus('ready');
          setMessage(`${uniqueEmails.length} unique email(s) found. Ready to simulate sending.`);
        } else {
          setStatus('error');
          setMessage('No valid email addresses found in the file.');
          setFile(null);
        }
      } catch (error) {
        console.error("Error parsing file:", error);
        setStatus('error');
        setMessage('Failed to parse the Excel file. Please ensure it is a valid .xlsx or .xls file.');
        setFile(null);
      }
    };
    reader.onerror = () => {
        setStatus('error');
        setMessage('Error reading the file.');
        setFile(null);
    }
    reader.readAsArrayBuffer(selectedFile);
  }, []);
  
  const handleFileSelect = (selectedFile: File | null) => {
    if (selectedFile) {
      parseExcelFile(selectedFile);
    }
  };

  const handleSendEmails = async () => {
    if (emails.length === 0) {
      setStatus('error');
      setMessage('No emails to send.');
      return;
    }

    setStatus('sending');
    setMessage(`Simulating sending... (0/${emails.length})`);
    
    try {
      const subject = "Testing mass";
      const body = "testing all the emails";
      
      await simulateMassEmailSend(emails, subject, body, (progress) => {
        setMessage(`Simulating sending... (${progress}/${emails.length})`);
      });

      setStatus('success');
      setMessage(`Simulation complete. Successfully "sent" emails to ${emails.length} addresses.`);
    } catch (error) {
      console.error("Error sending emails:", error);
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'An unknown error occurred while simulating sending emails.');
    }
  };

  const handleReset = () => {
    setFile(null);
    setEmails([]);
    setStatus('idle');
    setMessage('Please upload an Excel file to begin.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 space-y-6">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Mass Email Sender</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Upload an Excel file to send emails in bulk.</p>
        </header>
        
        <SecurityWarning />

        <main className="space-y-6">
          {!file && <FileUpload onFileSelect={handleFileSelect} />}

          <StatusBar status={status} message={message} />
          
          {emails.length > 0 && <EmailList emails={emails} />}
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
             {(status === 'ready' || status === 'success' || status === 'error') && emails.length > 0 && (
                <button
                    onClick={handleSendEmails}
                    disabled={status === 'sending'}
                    className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300"
                >
                    {status === 'sending' ? 'Simulating...' : (status === 'ready' ? `Simulate Sending ${emails.length} Emails` : 'Simulate Again')}
                </button>
             )}
             {file && (
                <button
                    onClick={handleReset}
                    className="w-full sm:w-auto px-6 py-3 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all duration-300"
                >
                    Start Over
                </button>
             )}
          </div>
        </main>
      </div>
    </div>
  );
}
