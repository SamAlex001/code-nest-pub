import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { HashLink } from "react-router-hash-link";
import {
    Menu,
    X,
    Code2,
} from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
                        <Code2 className="h-8 w-8 text-blue-500" />
                        <span className="ml-2 text-xl font-bold text-white">CodeNest</span>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        <Link to={"/"} className="text-gray-300 hover:text-white transition-colors duration-300">Home</Link>
                        <HashLink smooth to={"/#features"} className="text-gray-300 hover:text-white transition-colors duration-300">Features</HashLink>
                        <Link to={"/editor"} className="text-gray-300 hover:text-white transition-colors duration-300">Editor</Link>
                        <Link to={"/about"} className="text-gray-300 hover:text-white transition-colors duration-300">About</Link>
                        <Link to={"/contact"} className="text-gray-300 hover:text-white transition-colors duration-300">Contact</Link>
                        {/* <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Docs</a> */}
                        {/* <a href="#community" className="text-gray-300 hover:text-white transition-colors duration-300">Community</a> */}
                    </nav>

                    {/* Desktop CTA Button */}
                    <button
                        onClick={() => navigate("/editor")}
                        className="hidden md:block bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 cursor-pointer">
                        Get Started
                    </button>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden text-gray-300 hover:text-white transition-colors duration-300"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden bg-gray-800 border-t border-gray-700">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            <Link to={"/"} className="block px-3 py-2 text-gray-300 hover:text-white transition-colors duration-300">Home</Link>
                            <a href="#features" className="block px-3 py-2 text-gray-300 hover:text-white transition-colors duration-300">Features</a>
                            <Link to={"/editor"} className="block px-3 py-2 text-gray-300 hover:text-white transition-colors duration-300">Editor</Link>
                            <Link to={"/contact"} className="block px-3 py-2 text-gray-300 hover:text-white transition-colors duration-300">Contact</Link>
                            {/* <a href="#" className="block px-3 py-2 text-gray-300 hover:text-white transition-colors duration-300">Docs</a> */}
                            {/* <a href="#community" className="block px-3 py-2 text-gray-300 hover:text-white transition-colors duration-300">Community</a> */}
                            <button
                                onClick={() => navigate("/editor")}
                                className="w-full mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300">
                                Get Started
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header