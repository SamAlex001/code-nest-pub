import React, { useState } from 'react';
import { Play, Square, AlertCircle, CheckCircle, Terminal } from 'lucide-react';

const EditorOutput = ({ code = '', language = 'javascript' }) => {
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [error, setError] = useState('');
    const [hasRun, setHasRun] = useState(false);

    // Simulate code execution
    const executeCode = async () => {
        setIsRunning(true);
        setError('');
        setOutput('');
        setHasRun(true);

        try {
            // Simulate execution delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Simple JavaScript execution simulation
            if (language === 'javascript') {
                // Capture console.log outputs
                const logs = [];
                const originalLog = console.log;
                console.log = (...args) => {
                    logs.push(args.map(arg =>
                        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
                    ).join(' '));
                };

                try {
                    // Execute the code in a safe way (in a real app, this would be done server-side)
                    eval(code);
                    setOutput(logs.length > 0 ? logs.join('\n') : 'Code executed successfully (no output)');
                } catch (err) {
                    setError(err.message);
                } finally {
                    console.log = originalLog;
                }
            } else {
                // For other languages, show a placeholder
                setOutput(`Simulated output for ${language}:\nHello, World!\nCode executed successfully!`);
            }
        } catch (err) {
            setError('Execution failed: ' + err.message);
        } finally {
            setIsRunning(false);
        }
    };

    const stopExecution = () => {
        setIsRunning(false);
        setOutput(prev => prev + '\n\n[Execution stopped by user]');
    };

    return (
        <div className="h-full flex flex-col bg-gray-900 text-white">
            {/* Header */}
            <div className="bg-gray-800 border-b border-gray-700 px-2 sm:px-4 py-2 sm:py-3 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <Terminal className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                    <span className="text-xs sm:text-sm font-medium text-gray-300">Output</span>
                    {hasRun && !error && (
                        <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500" />
                    )}
                    {error && (
                        <AlertCircle className="h-3 w-3 sm:h-4 sm:w-4 text-red-500" />
                    )}
                </div>

                <div className="flex items-center space-x-1 sm:space-x-2">
                    {isRunning ? (
                        <button
                            onClick={stopExecution}
                            className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-1.5 bg-red-600 hover:bg-red-700 
                       text-white text-xs sm:text-sm font-medium rounded-md transition-colors duration-200
                       focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-800
                       touch-manipulation"
                        >
                            <Square className="h-3 w-3" />
                            <span className="hidden xs:inline">Stop</span>
                        </button>
                    ) : (
                        <button
                            onClick={executeCode}
                            disabled={!code.trim()}
                            className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-1.5 bg-green-600 hover:bg-green-700 
                       disabled:bg-gray-600 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-medium 
                       rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 
                       focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800
                       touch-manipulation"
                        >
                            <Play className="h-3 w-3" />
                            <span className="hidden xs:inline">Run</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Output Content */}
            <div className="flex-1 overflow-auto p-4">
                {!hasRun && (
                    <div className="h-full flex items-center justify-center text-gray-500">
                        <div className="text-center">
                            <Terminal className="h-12 w-12 mx-auto mb-4 opacity-50" />
                            <p className="text-lg font-medium mb-2">Ready to run</p>
                            <p className="text-sm">Click the Run button to execute your code</p>
                        </div>
                    </div>
                )}

                {isRunning && (
                    <div className="flex items-center space-x-3 text-blue-400">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-400"></div>
                        <span className="text-sm">Executing code...</span>
                    </div>
                )}

                {error && (
                    <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                            <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                            <div>
                                <h4 className="text-red-400 font-medium mb-1">Execution Error</h4>
                                <pre className="text-red-300 text-sm whitespace-pre-wrap font-mono">{error}</pre>
                            </div>
                        </div>
                    </div>
                )}

                {output && !error && (
                    <div className="bg-gray-800/50 border border-gray-600/30 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                                <h4 className="text-green-400 font-medium mb-2">Output</h4>
                                <pre className="text-gray-200 text-sm whitespace-pre-wrap font-mono leading-relaxed">
                                    {output}
                                </pre>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EditorOutput;