import React, { useState, useEffect } from 'react';
import { Settings, Palette, Type, Code, Monitor, ChevronDown, Menu } from 'lucide-react';

const EditorOptions = ({ setTheme, setFontSize, setFontFamily, setLanguage }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Handle viewport changes
    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
            // Auto-collapse on mobile
            if (mobile) {
                setIsCollapsed(true);
            }
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handleThemeChange = (e) => {
        setTheme(e.target.value);
    }
    const handleFontSizeChange = (e) => {
        setFontSize(e.target.value);
    }
    const handleFontFamilyChange = (e) => {
        setFontFamily(e.target.value);
    }
    const handleLanguageChange = (e) => {
        setLanguage(e.target.value);
    }

    const fontFamily = [
        "Fira Code, monospace",
        "JetBrains Mono, monospace",
        "Source Code Pro, monospace",
        "Cascadia Code, monospace",
        "Consolas, monospace",
    ];

    const language = ["javascript", "python", "java", "csharp", "cpp"];
    const fontSize = [18, 20, 22, 24, 26, 28, 32, 38];

    const themes = [
        { value: "vs-dark", label: "VS Dark", icon: "🌙" },
        { value: "vs", label: "Light", icon: "☀️" },
        { value: "hc-black", label: "High Contrast Dark", icon: "⚫" },
        { value: "hc-light", label: "High Contrast Light", icon: "⚪" }
    ];

    const SelectField = ({ icon: Icon, label, id, defaultValue, onChange, options, className = "" }) => (
        <div className={`flex items-center space-x-2 ${className}`}>
            <Icon className="h-4 w-4 text-gray-400 flex-shrink-0" />
            <label htmlFor={id} className="text-xs sm:text-sm text-gray-300 font-medium whitespace-nowrap">
                {label}:
            </label>
            <select 
                name={id} 
                id={id} 
                defaultValue={defaultValue}
                onChange={onChange}
                className="bg-gray-700 text-gray-200 border border-gray-600 rounded-md px-2 py-1.5 text-xs sm:text-sm
                         focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                         hover:bg-gray-600 cursor-pointer min-w-0 flex-shrink touch-manipulation"
            >
                {options.map((option, index) => (
                    <option key={index} value={option.value || option}>
                        {option.label || (typeof option === 'string' ? 
                            (option.includes(',') ? option.split(',')[0] : option.charAt(0).toUpperCase() + option.slice(1)) 
                            : option)}
                    </option>
                ))}
            </select>
        </div>
    );

    return (
        <div className="bg-gray-800 border-b border-gray-700 px-2 sm:px-4 py-2 sm:py-3">
            <div className="max-w-7xl mx-auto">
                {/* Mobile/Tablet Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                        <Settings className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                        <span className="text-xs sm:text-sm font-medium text-gray-300">
                            {isMobile ? 'Settings' : 'Editor Settings'}
                        </span>
                    </div>

                    {/* Toggle button for mobile/tablet */}
                    {isMobile && (
                        <button
                            onClick={() => setIsCollapsed(!isCollapsed)}
                            className="flex items-center space-x-1 px-2 py-1 text-gray-400 hover:text-gray-200 
                                     transition-colors duration-200 touch-manipulation"
                            aria-label={isCollapsed ? 'Show editor options' : 'Hide editor options'}
                        >
                            <Menu className="h-4 w-4" />
                            <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${
                                isCollapsed ? 'rotate-0' : 'rotate-180'
                            }`} />
                        </button>
                    )}
                </div>

                {/* Controls */}
                <div className={`transition-all duration-300 ease-in-out ${
                    isMobile && isCollapsed ? 'max-h-0 opacity-0 overflow-hidden' : 'max-h-96 opacity-100'
                }`}>
                    <div className={`${isMobile ? 'mt-3 space-y-3' : 'mt-0'}`}>
                        {isMobile ? (
                            // Mobile: Stacked layout
                            <div className="grid grid-cols-1 gap-3">
                                <div className="grid grid-cols-2 gap-3">
                                    <SelectField
                                        icon={Palette}
                                        label="Theme"
                                        id="editor-theme"
                                        defaultValue="vs-dark"
                                        onChange={handleThemeChange}
                                        options={themes}
                                    />
                                    <SelectField
                                        icon={Code}
                                        label="Language"
                                        id="editor-language"
                                        defaultValue="javascript"
                                        onChange={handleLanguageChange}
                                        options={language}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <SelectField
                                        icon={Type}
                                        label="Size"
                                        id="editor-fontSize"
                                        defaultValue={20}
                                        onChange={handleFontSizeChange}
                                        options={fontSize.map(size => ({ value: size, label: `${size}px` }))}
                                    />
                                    <SelectField
                                        icon={Monitor}
                                        label="Font"
                                        id="editor-fontFamily"
                                        defaultValue="Fira Code, monospace"
                                        onChange={handleFontFamilyChange}
                                        options={fontFamily}
                                    />
                                </div>
                            </div>
                        ) : (
                            // Desktop/Tablet: Horizontal layout
                            <div className="flex items-center justify-end space-x-3 lg:space-x-6 mt-2 lg:mt-0">
                                <SelectField
                                    icon={Palette}
                                    label="Theme"
                                    id="editor-theme"
                                    defaultValue="vs-dark"
                                    onChange={handleThemeChange}
                                    options={themes}
                                    className="hidden lg:flex"
                                />
                                <SelectField
                                    icon={Type}
                                    label="Size"
                                    id="editor-fontSize"
                                    defaultValue={20}
                                    onChange={handleFontSizeChange}
                                    options={fontSize.map(size => ({ value: size, label: `${size}px` }))}
                                />
                                <SelectField
                                    icon={Monitor}
                                    label="Font"
                                    id="editor-fontFamily"
                                    defaultValue="Fira Code, monospace"
                                    onChange={handleFontFamilyChange}
                                    options={fontFamily}
                                    className="hidden md:flex"
                                />
                                <SelectField
                                    icon={Code}
                                    label="Language"
                                    id="editor-language"
                                    defaultValue="javascript"
                                    onChange={handleLanguageChange}
                                    options={language}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EditorOptions