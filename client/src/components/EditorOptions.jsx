import { Settings, Palette, Type, Code, Monitor } from 'lucide-react';

const EditorOptions = ({ setTheme, setFontSize, setFontFamily, setLanguage }) => {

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

    const language = ["javascript", "python", "java", "csharp", "cpp", "html", "css"];
    const fontSize = [18, 20, 22, 24, 26, 28, 32, 38];

    const themes = [
        { value: "vs-dark", label: "VS Dark", icon: "🌙" },
        { value: "vs", label: "Light", icon: "☀️" },
        { value: "hc-black", label: "High Contrast Dark", icon: "⚫" },
        { value: "hc-light", label: "High Contrast Light", icon: "⚪" }
    ];

    return (
        <div className="bg-gray-800 border-b border-gray-700 px-4 py-3">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between">
                    {/* Left side - Settings icon and title */}
                    <div className="flex items-center space-x-3">
                        <Settings className="h-5 w-5 text-gray-400" />
                        <span className="text-sm font-medium text-gray-300">Editor Settings</span>
                    </div>

                    {/* Right side - Controls */}
                    <div className="flex items-center space-x-6">
                        {/* Theme Selector */}
                        <div className="flex items-center space-x-2">
                            <Palette className="h-4 w-4 text-gray-400" />
                            <label htmlFor="editor-theme" className="text-sm text-gray-300 font-medium">
                                Theme:
                            </label>
                            <select 
                                name="theme" 
                                id="editor-theme" 
                                defaultValue={"vs-dark"}
                                onChange={(e) => handleThemeChange(e)}
                                className="bg-gray-700 text-gray-200 border border-gray-600 rounded-md px-3 py-1.5 text-sm
                                         focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                                         hover:bg-gray-600 cursor-pointer"
                            >
                                {themes.map((theme, index) => (
                                    <option key={index} value={theme.value}>
                                        {theme.icon} {theme.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Font Size Selector */}
                        <div className="flex items-center space-x-2">
                            <Type className="h-4 w-4 text-gray-400" />
                            <label htmlFor="editor-fontSize" className="text-sm text-gray-300 font-medium">
                                Size:
                            </label>
                            <select 
                                name="fontSize" 
                                id="editor-fontSize" 
                                defaultValue={20}
                                onChange={(e) => handleFontSizeChange(e)}
                                className="bg-gray-700 text-gray-200 border border-gray-600 rounded-md px-3 py-1.5 text-sm
                                         focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                                         hover:bg-gray-600 cursor-pointer"
                            >
                                {fontSize.map((size, index) => (
                                    <option key={index} value={size}>{size}px</option>
                                ))}
                            </select>
                        </div>

                        {/* Font Family Selector */}
                        <div className="flex items-center space-x-2">
                            <Monitor className="h-4 w-4 text-gray-400" />
                            <label htmlFor="editor-fontFamily" className="text-sm text-gray-300 font-medium">
                                Font:
                            </label>
                            <select 
                                name="fontFamily" 
                                id="editor-fontFamily" 
                                defaultValue={"Fira Code, monospace"}
                                onChange={(e) => handleFontFamilyChange(e)}
                                className="bg-gray-700 text-gray-200 border border-gray-600 rounded-md px-3 py-1.5 text-sm
                                         focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                                         hover:bg-gray-600 cursor-pointer"
                            >
                                {fontFamily.map((font, index) => (
                                    <option key={index} value={font}>
                                        {font.split(',')[0]}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Language Selector */}
                        <div className="flex items-center space-x-2">
                            <Code className="h-4 w-4 text-gray-400" />
                            <label htmlFor="editor-language" className="text-sm text-gray-300 font-medium">
                                Language:
                            </label>
                            <select 
                                name="language" 
                                id="editor-language" 
                                defaultValue={"javascript"}
                                onChange={(e) => handleLanguageChange(e)}
                                className="bg-gray-700 text-gray-200 border border-gray-600 rounded-md px-3 py-1.5 text-sm
                                         focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                                         hover:bg-gray-600 cursor-pointer"
                            >
                                {language.map((lang, index) => (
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