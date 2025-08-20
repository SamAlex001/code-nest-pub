import { Settings, Palette, Type, Code, Monitor } from 'lucide-react';

const EditorOptions = ({ 
    theme, 
    fontSize, 
    fontFamily, 
    language, 
    setTheme, 
    setFontSize, 
    setFontFamily, 
    setLanguage,
    isMobile,
    isTablet 
}) => {

    const handleThemeChange = (e) => {
        setTheme(e.target.value);
    }
    const handleFontSizeChange = (e) => {
        setFontSize(parseInt(e.target.value));
    }
    const handleFontFamilyChange = (e) => {
        setFontFamily(e.target.value);
    }
    const handleLanguageChange = (e) => {
        setLanguage(e.target.value);
    }

    const fontFamilyOptions = [
        "Fira Code, monospace",
        "JetBrains Mono, monospace",
        "Source Code Pro, monospace",
        "Cascadia Code, monospace",
        "Consolas, monospace",
    ];

    const languageOptions = ["javascript", "python", "java", "csharp", "cpp", "html", "css"];
    const fontSizeOptions = isMobile ? [12, 14, 16, 18] : [14, 16, 18, 20, 22, 24, 26, 28];

    const themes = [
        { value: "vs-dark", label: "VS Dark", icon: "🌙" },
        { value: "vs", label: "Light", icon: "☀️" },
        { value: "hc-black", label: "High Contrast Dark", icon: "⚫" },
        { value: "hc-light", label: "High Contrast Light", icon: "⚪" }
    ];

    if (isMobile) {
        return (
            <div className="bg-gray-800 border-b border-gray-700 px-3 py-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Settings className="h-4 w-4 text-gray-400" />
                        <span className="text-xs font-medium text-gray-300">Settings</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                        {/* Language Selector - Most important on mobile */}
                        <div className="flex items-center space-x-1">
                            <Code className="h-3 w-3 text-gray-400" />
                            <select 
                                name="language" 
                                value={language}
                                onChange={handleLanguageChange}
                                className="bg-gray-700 text-gray-200 border border-gray-600 rounded px-2 py-1 text-xs
                                         focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                                         hover:bg-gray-600 cursor-pointer"
                            >
                                {languageOptions.map((lang, index) => (
                                    <option key={index} value={lang}>
                                        {lang.charAt(0).toUpperCase() + lang.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Theme Selector */}
                        <div className="flex items-center space-x-1">
                            <Palette className="h-3 w-3 text-gray-400" />
                            <select 
                                name="theme" 
                                value={theme}
                                onChange={handleThemeChange}
                                className="bg-gray-700 text-gray-200 border border-gray-600 rounded px-2 py-1 text-xs
                                         focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                                         hover:bg-gray-600 cursor-pointer"
                            >
                                {themes.map((themeOption, index) => (
                                    <option key={index} value={themeOption.value}>
                                        {themeOption.icon}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Font Size */}
                        <div className="flex items-center space-x-1">
                            <Type className="h-3 w-3 text-gray-400" />
                            <select 
                                name="fontSize" 
                                value={fontSize}
                                onChange={handleFontSizeChange}
                                className="bg-gray-700 text-gray-200 border border-gray-600 rounded px-2 py-1 text-xs
                                         focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                                         hover:bg-gray-600 cursor-pointer"
                            >
                                {fontSizeOptions.map((size, index) => (
                                    <option key={index} value={size}>{size}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-800 border-b border-gray-700 px-4 py-3 overflow-x-auto">
            <div className="max-w-7xl mx-auto">
                <div className={`flex items-center justify-between ${isTablet ? 'flex-wrap gap-2' : ''}`}>
                    {/* Left side - Settings icon and title */}
                    <div className="flex items-center space-x-3">
                        <Settings className="h-5 w-5 text-gray-400" />
                        <span className={`${isTablet ? 'text-xs' : 'text-sm'} font-medium text-gray-300`}>
                            {isTablet ? 'Settings' : 'Editor Settings'}
                        </span>
                    </div>

                    {/* Right side - Controls */}
                    <div className={`flex items-center ${isTablet ? 'space-x-3' : 'space-x-6'} ${isTablet ? 'flex-wrap' : ''}`}>
                        {/* Theme Selector */}
                        <div className={`flex items-center ${isTablet ? 'space-x-1' : 'space-x-2'}`}>
                            <Palette className={`${isTablet ? 'h-3 w-3' : 'h-4 w-4'} text-gray-400`} />
                            <label htmlFor="editor-theme" className={`${isTablet ? 'text-xs' : 'text-sm'} text-gray-300 font-medium`}>
                                {isTablet ? '' : 'Theme:'}
                            </label>
                            <select 
                                name="theme" 
                                id="editor-theme" 
                                value={theme}
                                onChange={(e) => handleThemeChange(e)}
                                className={`bg-gray-700 text-gray-200 border border-gray-600 rounded-md ${isTablet ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm'}
                                         focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                                         hover:bg-gray-600 cursor-pointer"
                            >
                                {themes.map((theme, index) => (
                                    <option key={index} value={theme.value}>
                                        {isTablet ? theme.icon : `${theme.icon} ${theme.label}`}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Font Size Selector */}
                        <div className={`flex items-center ${isTablet ? 'space-x-1' : 'space-x-2'}`}>
                            <Type className={`${isTablet ? 'h-3 w-3' : 'h-4 w-4'} text-gray-400`} />
                            <label htmlFor="editor-fontSize" className={`${isTablet ? 'text-xs' : 'text-sm'} text-gray-300 font-medium`}>
                                {isTablet ? '' : 'Size:'}
                            </label>
                            <select 
                                name="fontSize" 
                                id="editor-fontSize" 
                                value={fontSize}
                                onChange={(e) => handleFontSizeChange(e)}
                                className={`bg-gray-700 text-gray-200 border border-gray-600 rounded-md ${isTablet ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm'}
                                         focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                                         hover:bg-gray-600 cursor-pointer"
                            >
                                {fontSizeOptions.map((size, index) => (
                                    <option key={index} value={size}>{size}{isTablet ? '' : 'px'}</option>
                                ))}
                            </select>
                        </div>

                        {/* Font Family Selector */}
                        <div className={`flex items-center ${isTablet ? 'space-x-1' : 'space-x-2'}`}>
                            <Monitor className={`${isTablet ? 'h-3 w-3' : 'h-4 w-4'} text-gray-400`} />
                            <label htmlFor="editor-fontFamily" className={`${isTablet ? 'text-xs' : 'text-sm'} text-gray-300 font-medium`}>
                                {isTablet ? '' : 'Font:'}
                            </label>
                            <select 
                                name="fontFamily" 
                                id="editor-fontFamily" 
                                value={fontFamily}
                                onChange={(e) => handleFontFamilyChange(e)}
                                className={`bg-gray-700 text-gray-200 border border-gray-600 rounded-md ${isTablet ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm'}
                                         focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                                         hover:bg-gray-600 cursor-pointer"
                            >
                                {fontFamilyOptions.map((font, index) => (
                                    <option key={index} value={font}>
                                        {font.split(',')[0]}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Language Selector */}
                        <div className={`flex items-center ${isTablet ? 'space-x-1' : 'space-x-2'}`}>
                            <Code className={`${isTablet ? 'h-3 w-3' : 'h-4 w-4'} text-gray-400`} />
                            <label htmlFor="editor-language" className={`${isTablet ? 'text-xs' : 'text-sm'} text-gray-300 font-medium`}>
                                {isTablet ? '' : 'Language:'}
                            </label>
                            <select 
                                name="language" 
                                id="editor-language" 
                                value={language}
                                onChange={(e) => handleLanguageChange(e)}
                                className={`bg-gray-700 text-gray-200 border border-gray-600 rounded-md ${isTablet ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm'}
                                         focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                                         hover:bg-gray-600 cursor-pointer"
                            >
                                {languageOptions.map((lang, index) => (
                                    <option key={index} value={lang}>
                                        {lang.charAt(0).toUpperCase() + lang.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EditorOptions