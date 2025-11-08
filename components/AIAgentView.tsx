
import React, { useState } from 'react';
import { analyzePatientRequest } from '../services/geminiService';
import { AIAnalysisResult } from '../types';
import { SparklesIcon } from './Icons';

const LoadingSpinner = () => (
    <div className="flex justify-center items-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
);

const UrgencyBadge: React.FC<{ urgency: AIAnalysisResult['urgency'] }> = ({ urgency }) => {
    const urgencyMap = {
        LOW: 'bg-green-100 text-green-800',
        MEDIUM: 'bg-yellow-100 text-yellow-800',
        HIGH: 'bg-orange-100 text-orange-800',
        EMERGENCY: 'bg-red-100 text-red-800',
    };
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${urgencyMap[urgency] || 'bg-gray-100'}`}>{urgency}</span>
}

const AIAgentView: React.FC = () => {
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<AIAnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = async () => {
        if (!message.trim()) {
            setError('Please enter a message to analyze.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const analysis = await analyzePatientRequest(message);
            setResult(analysis);
        } catch (err) {
            setError('An unexpected error occurred. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="flex items-center space-x-3 mb-4">
                <SparklesIcon />
                <h1 className="text-3xl font-bold text-gray-800">AI Reception Agent</h1>
            </div>
            <p className="text-gray-600 mb-8">Paste a patient's message from WhatsApp or a phone call transcript to get an instant analysis and suggested reply.</p>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
                <h2 className="text-lg font-semibold text-gray-700 mb-4">Patient Message</h2>
                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g., 'Hi, this is Jane Doe. I'd like to see Dr. Reed about a cough next Monday afternoon.'"
                    className="w-full h-32 p-3 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    disabled={isLoading}
                />
                <button
                    onClick={handleAnalyze}
                    disabled={isLoading}
                    className="mt-4 w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 disabled:bg-blue-300 transition-all duration-200"
                >
                    {isLoading ? 'Analyzing...' : 'Analyze Message'}
                </button>
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>

            {isLoading && <div className="mt-8"><LoadingSpinner /></div>}
            
            {result && (
                <div className="mt-8 bg-white p-6 rounded-xl shadow-md animate-fade-in">
                    <h2 className="text-lg font-semibold text-gray-700 mb-4">Analysis Result</h2>
                    {result.intent === 'ERROR' ? (
                        <div className="p-4 bg-red-50 border border-red-200 rounded-md">
                            <p className="font-semibold text-red-800">Analysis Error</p>
                            <p className="text-red-700">{result.suggestedReply}</p>
                        </div>
                    ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <h3 className="text-sm font-medium text-gray-500">Intent</h3>
                                <p className="text-md font-semibold text-gray-800">{result.intent}</p>
                            </div>
                             <div>
                                <h3 className="text-sm font-medium text-gray-500">Urgency</h3>
                                <UrgencyBadge urgency={result.urgency}/>
                            </div>
                            {result.patientName && (
                                <div>
                                    <h3 className="text-sm font-medium text-gray-500">Patient Name</h3>
                                    <p className="text-md font-semibold text-gray-800">{result.patientName}</p>
                                </div>
                            )}
                            {result.doctorName && (
                                <div>
                                    <h3 className="text-sm font-medium text-gray-500">Requested Doctor</h3>
                                    <p className="text-md font-semibold text-gray-800">{result.doctorName}</p>
                                </div>
                            )}
                             {result.requestedDate && (
                                <div>
                                    <h3 className="text-sm font-medium text-gray-500">Requested Time</h3>
                                    <p className="text-md font-semibold text-gray-800">{result.requestedDate}</p>
                                </div>
                            )}
                             {result.reason && (
                                <div>
                                    <h3 className="text-sm font-medium text-gray-500">Reason for Visit</h3>
                                    <p className="text-md font-semibold text-gray-800">{result.reason}</p>
                                </div>
                            )}
                        </div>
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
                            <h3 className="text-sm font-medium text-blue-800 mb-2">Suggested Reply</h3>
                            <p className="text-md text-blue-900 italic">"{result.suggestedReply}"</p>
                        </div>
                    </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AIAgentView;
