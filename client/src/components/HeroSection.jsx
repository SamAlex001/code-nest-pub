import {
    Play,
} from 'lucide-react';
import { useNavigate } from "react-router";

const HeroSection = () => {
    const navigate = useNavigate();

    return (
        <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Hero Content */}
                    <div className="text-center lg:text-left">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                            Build, Edit & Run Code in Your
                            <span className="text-blue-500"> Nest</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            The modern code editor that adapts to your workflow. Write, collaborate, and deploy with
                            real-time editing, multi-language support, and powerful developer tools.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button
                                onClick={() => navigate("/editor")}
                                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center cursor-pointer">
                                <Play className="h-5 w-5 mr-2" />
                                Start Coding Now
                            </button>
                        </div>
                    </div>

                    {/* Code Editor Preview */}
                    <div className="relative">
                        <div className="bg-gray-800 rounded-lg border border-gray-700 shadow-2xl overflow-hidden">
                            {/* Editor Header */}
                            <div className="bg-gray-700 px-4 py-3 flex items-center space-x-2">
                                <div className="flex space-x-2">
                                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                </div>
                                <div className="flex-1 text-center">
                                    <span className="text-sm text-gray-300">main.js</span>
                                </div>
                            </div>

                            {/* Code Content */}
                            <div className="p-4 font-mono text-sm">
                                <div className="text-gray-500">1</div>
                                <div className="text-gray-500">2</div>
                                <div className="text-gray-500">3</div>
                                <div className="text-gray-500">4</div>
                                <div className="text-gray-500">5</div>
                                <div className="text-gray-500">6</div>
                                <div className="text-gray-500">7</div>
                                <div className="text-gray-500">8</div>
                            </div>

                            <div className="absolute top-16 left-12 right-4 bottom-4 text-sm">
                                <div className="text-blue-400">
                                    function
                                    <span className='text-yellow-400'> createAwesomeApp</span>
                                    <span className="text-gray-300">{'() {'}</span>
                                </div>
                                <div className="text-gray-500 ml-4">// Your code here</div>
                                <div className="text-yellow-400 ml-4">

                                </div>
                                <div className="text-gray-300"></div>
                                <div className="text-green-400 ml-4">
                                    console.log
                                    <span className="text-gray-300">('Welcome to CodeNest!');</span>
                                </div>
                                <div className="text-gray-300">{'}'}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection