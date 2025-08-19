import {
    Code2,
    Github,
    Twitter,
    MessageCircle,
    ExternalLink,
} from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-gray-300 mb-[-25px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex justify-center text-center">
                    <div>
                        <div className="flex items-center justify-center mb-4">
                            <Code2 className="h-8 w-8 text-blue-500" />
                            <span className="ml-2 text-xl font-bold text-white">CodeNest</span>
                        </div>
                        <p className="text-gray-400 mb-4 max-w-md mx-auto">
                            The modern code editor for developers who demand excellence.
                        </p>
                        <div className="flex justify-center space-x-4">
                            <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors duration-300">
                                <Github className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors duration-300">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors duration-300">
                                <MessageCircle className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>


                <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <div className="text-gray-400 mb-4 md:mb-0">
                        © 2025 CodeNest. All rights reserved.
                    </div>
                    <div className="flex space-x-6">
                        <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors duration-300">Privacy Policy</a>
                        <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors duration-300">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer