import React, { useState } from 'react';
import { Play, Square, AlertCircle, CheckCircle, Terminal } from 'lucide-react';
import { LANGUAGE_BOILERPLATES } from '../constants';


const EditorOutput = ({ code = '', language = 'javascript', stdin }) => {
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [error, setError] = useState('');
    const [hasRun, setHasRun] = useState(false);
    const langobj = LANGUAGE_BOILERPLATES.find(ev => ev.name === language.toLowerCase());
    // const lang_name = langobj ? langobj.name : undefined;
    const lang_id = langobj ? langobj.language_id : undefined;
    const APP_URL = import.meta.env.VITE_APP_URL;
    // console.log(lang_name)
    // console.log(lang_id)


    // Simulate code execution
    const executeCode = async () => {
        setIsRunning(true);
        setError('');
        setOutput('');
        setHasRun(true);

        try {
            const response = await fetch(`${APP_URL}/execution`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    source_code: code,
                    language_id: lang_id,
                    stdin: stdin || "",
                })
            })

            const data = await response.json();

            // console.log(data) // Test the data from server

            if (data.stdout) {
                setOutput(data.stdout)
            } else if (data.stderr) {
                setError(data.stderr)
            } else if (data.compile_output) {
                setError(data.compile_output);
            } else {
                setError("Unknown error occurred");
            }
        } catch (err) {
            setError('Server error: ' + err.message);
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
                       text-white text-xs sm:text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer
                       focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 focus:ring-offset-gray-800
                       touch-manipulation"
                        >
                            <Square className="h-3 w-3" />
                        </button>
                    ) : (
                        <button
                            onClick={executeCode}
                            disabled={!code}
                            className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-1.5 bg-green-600 hover:bg-green-700 
                       disabled:bg-gray-600 cursor-pointer text-white text-xs sm:text-sm font-medium 
                       rounded-md transition-colors duration-200 focus:outline-none focus:ring-1 
                       focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800
                       touch-manipulation"
                        >
                            <Play className="h-3 w-3" />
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