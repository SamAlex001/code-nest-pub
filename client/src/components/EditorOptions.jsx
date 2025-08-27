import React, { useState, useEffect } from 'react';
import { Settings, ChevronDown, Menu } from 'lucide-react';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';

const EditorOptions = ({
    language, setLanguage,
    theme, setTheme,
    fontSize, setFontSize,
    fontFamily, setFontFamily }) => {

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

    const fontFamilies = [
        { value: "Fira Code, monospace", label: "Fira Code" },
        { value: "JetBrains Mono, monospace", label: "JetBrains Mono" },
        { value: "Source Code Pro, monospace", label: "Source Code Pro" },
        { value: "Cascadia Code, monospace", label: "Cascadia Code" },
        { value: "Consolas, monospace", label: "Consolas" }
    ];


    const languages = [
        { language: "javascript", label: "Javascript" },
        { language: "python", label: "Python" },
        { language: "java", label: "Java" },
        { language: "csharp", label: "C#" },
        { language: "cpp", label: "C++" }
    ];

    const fontSizes = [
        { value: 18, label: "18px" },
        { value: 20, label: "20px" },
        { value: 22, label: "22px" },
        { value: 24, label: "24px" },
        { value: 26, label: "26px" }
    ];

    const themes = [
        { value: "vs-dark", label: "VS Dark", icon: "🌙" },
        { value: "vs", label: "Light", icon: "☀️" },
        { value: "hc-black", label: "High Contrast Dark", icon: "⚫" },
        { value: "hc-light", label: "High Contrast Light", icon: "⚪" }
    ];

    const SelectField = ({ icon: Icon, label, id, defaultValue, onChange, options, className = "" }) => (
        <div className={`flex items-center space-x-2 ${className}`}>
            {Icon && <Icon className="h-4 w-4 text-gray-400 flex-shrink-0 lg:hidden" />}
            <label htmlFor={id} className="hidden lg:block text-xs sm:text-sm text-gray-300 font-medium whitespace-nowrap">
                {label}:
            </label>
            <select
                name={id}
                id={id}
                defaultValue={defaultValue}
                onChange={onChange}
                className="bg-gray-700 text-gray-200 border border-gray-600 rounded-md px-2 py-1.5 text-xs sm:text-sm
                         focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200
                         hover:bg-gray-600 cursor-pointer min-w-0 flex-shrink touch-manipulation outline-0"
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
            <div className="max-w-7xl mx-auto lg:flex lg:flex-row lg:items-center lg:justify-start lg:gap-[20px]">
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
                            <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${isCollapsed ? 'rotate-0' : 'rotate-180'
                                }`} />
                        </button>
                    )}
                </div>

                {/* Controls */}
                <div className={`transition-all duration-300 ease-in-out ${isMobile && isCollapsed ? 'max-h-0 opacity-0 overflow-hidden' : 'max-h-96 opacity-100'
                    }`}>
                    <div className={`${isMobile ? 'mt-3 space-y-3' : 'mt-0'}`}>
                        {isMobile ? (
                            // Mobile: Stacked layout
                            <div className="grid grid-cols-1 gap-3">
                                <div className="grid grid-cols-2 gap-3">
                                    <FormControl sx={{ minWidth: 100 }}>
                                        <InputLabel id="editor-language-label"
                                            sx={{ color: "white", "&.Mui-focused": { color: "white" } }}
                                        >Language</InputLabel>
                                        <Select
                                            labelId="editor-language-label"
                                            id="editor-language-select"
                                            value={language}
                                            label="Language"
                                            onChange={handleLanguageChange}
                                            sx={{
                                                "& .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "#d6d4d4",             // default
                                                },
                                                "&:hover .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "lightblue",         // on hover
                                                },
                                                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "dodgerblue",        // on focus
                                                },
                                                color: "white", "& .MuiSelect-icon": {
                                                    color: "white"
                                                },
                                                "& .MuiOutlinedInput-input": {
                                                    padding: "8px 14px",   // top/bottom, left/right
                                                },
                                                minHeight: "36px"
                                            }}
                                            MenuProps={{
                                                PaperProps: {
                                                    sx: {
                                                        bgcolor: "#252525",        // background of the dropdown
                                                        color: "white",          // text color inside dropdown
                                                    }
                                                }
                                            }}
                                        >
                                            {languages.map((language, index) => (
                                                <MenuItem key={index} value={language.language}>{language.label}</MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>

                                    <FormControl>
                                        <InputLabel id="editor-fontsize-label"
                                            sx={{ color: "white", "&.Mui-focused": { color: "white" } }}
                                        >Font Size</InputLabel>
                                        <Select
                                            labelId="editor-fontsize-label"
                                            id="editor-fontsize-select"
                                            value={fontSize}
                                            label="Font Size"
                                            onChange={handleFontSizeChange}
                                            sx={{
                                                "& .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "#d6d4d4",             // default
                                                },
                                                "&:hover .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "lightblue",         // on hover
                                                },
                                                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "dodgerblue",        // on focus
                                                },
                                                color: "white", "& .MuiSelect-icon": {
                                                    color: "white"
                                                },
                                                "& .MuiOutlinedInput-input": {
                                                    padding: "8px 14px",   // top/bottom, left/right
                                                },
                                                minHeight: "36px"
                                            }}
                                            MenuProps={{
                                                PaperProps: {
                                                    sx: {
                                                        bgcolor: "#252525",        // background of the dropdown
                                                        color: "white",          // text color inside dropdown
                                                    }
                                                }
                                            }}
                                        >
                                            {fontSizes.map((fsize, index) => (
                                                <MenuItem key={index} value={fsize.value}>{fsize.label}</MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <FormControl>
                                        <InputLabel id="editor-fontFamily-label"
                                            sx={{ color: "white", "&.Mui-focused": { color: "white" } }}
                                        >Font Family</InputLabel>
                                        <Select
                                            labelId="editor-fontFamily-label"
                                            id="editor-fontFamily-select"
                                            value={fontFamily}
                                            label="Font Family"
                                            onChange={handleFontFamilyChange}
                                            sx={{
                                                "& .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "#d6d4d4",             // default
                                                },
                                                "&:hover .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "lightblue",         // on hover
                                                },
                                                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "dodgerblue",        // on focus
                                                },
                                                color: "white", "& .MuiSelect-icon": {
                                                    color: "white"
                                                },
                                                "& .MuiOutlinedInput-input": {
                                                    padding: "8px 14px",   // top/bottom, left/right
                                                },
                                                minHeight: "36px"
                                            }}
                                            MenuProps={{
                                                PaperProps: {
                                                    sx: {
                                                        bgcolor: "#252525",        // background of the dropdown
                                                        color: "white",          // text color inside dropdown
                                                    }
                                                }
                                            }}
                                        >
                                            {fontFamilies.map((fontfam, index) => (
                                                <MenuItem key={index} value={fontfam.value}>{fontfam.label}</MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>

                                    <FormControl>
                                        <InputLabel id="editor-theme-label"
                                            sx={{ color: "white", "&.Mui-focused": { color: "white" } }}
                                        >Theme</InputLabel>
                                        <Select
                                            labelId="editor-theme-label"
                                            id="editor-theme-select"
                                            value={theme}
                                            label="Theme"
                                            onChange={handleThemeChange}
                                            sx={{
                                                "& .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "white",             // default
                                                },
                                                "&:hover .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "lightblue",         // on hover
                                                },
                                                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                                    borderColor: "dodgerblue",        // on focus
                                                },
                                                color: "white", "& .MuiSelect-icon": {
                                                    color: "white"
                                                },
                                                "& .MuiOutlinedInput-input": {
                                                    padding: "8px 14px",   // top/bottom, left/right
                                                },
                                                minHeight: "36px"
                                            }}
                                            MenuProps={{
                                                PaperProps: {
                                                    sx: {
                                                        bgcolor: "#252525",        // background of the dropdown
                                                        color: "white",          // text color inside dropdown
                                                    }
                                                }
                                            }}
                                        >
                                            {themes.map((themes, index) => (
                                                <MenuItem key={index} value={themes.value}>{themes.label}</MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </div>
                            </div>
                        ) : (
                            // Desktop/Tablet: Horizontal layout
                            <div className="space-x-3 lg:space-x-6 mt-2 lg:mt-2 lg:flex lg:flex-row lg:gap-[40px] md:mt-[20px] md:flex md:flex-row md:gap-[20px] ">
                                <FormControl sx={{ minWidth: 100 }}>
                                    <InputLabel id="editor-language-label"
                                        sx={{ color: "white", "&.Mui-focused": { color: "white" } }}
                                    >Language</InputLabel>
                                    <Select
                                        labelId="editor-language-label"
                                        id="editor-language-select"
                                        value={language}
                                        label="Language"
                                        onChange={handleLanguageChange}
                                        sx={{
                                            "& .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#d6d4d4",             // default
                                            },
                                            "&:hover .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "lightblue",         // on hover
                                            },
                                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "dodgerblue",        // on focus
                                            },
                                            color: "white", "& .MuiSelect-icon": {
                                                color: "white"
                                            },
                                            "& .MuiOutlinedInput-input": {
                                                padding: "8px 14px",   // top/bottom, left/right
                                            },
                                            minHeight: "36px"
                                        }}
                                        MenuProps={{
                                            PaperProps: {
                                                sx: {
                                                    bgcolor: "#252525",        // background of the dropdown
                                                    color: "white",          // text color inside dropdown
                                                }
                                            }
                                        }}
                                    >
                                        {languages.map((language, index) => (
                                            <MenuItem key={index} value={language.language}>{language.label}</MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>

                                <FormControl>
                                    <InputLabel id="editor-fontsize-label"
                                        sx={{ color: "white", "&.Mui-focused": { color: "white" } }}
                                    >Font Size</InputLabel>
                                    <Select
                                        labelId="editor-fontsize-label"
                                        id="editor-fontsize-select"
                                        value={fontSize}
                                        label="Font Size"
                                        onChange={handleFontSizeChange}
                                        sx={{
                                            "& .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#d6d4d4",             // default
                                            },
                                            "&:hover .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "lightblue",         // on hover
                                            },
                                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "dodgerblue",        // on focus
                                            },
                                            color: "white", "& .MuiSelect-icon": {
                                                color: "white"
                                            },
                                            "& .MuiOutlinedInput-input": {
                                                padding: "8px 14px",   // top/bottom, left/right
                                            },
                                            minHeight: "36px"
                                        }}
                                        MenuProps={{
                                            PaperProps: {
                                                sx: {
                                                    bgcolor: "#252525",        // background of the dropdown
                                                    color: "white",          // text color inside dropdown
                                                }
                                            }
                                        }}
                                    >
                                        {fontSizes.map((fsize, index) => (
                                            <MenuItem key={index} value={fsize.value}>{fsize.label}</MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>

                                <FormControl>
                                    <InputLabel id="editor-fontFamily-label"
                                        sx={{ color: "white", "&.Mui-focused": { color: "white" } }}
                                    >Font Family</InputLabel>
                                    <Select
                                        labelId="editor-fontFamily-label"
                                        id="editor-fontFamily-select"
                                        value={fontFamily}
                                        label="Font Family"
                                        onChange={handleFontFamilyChange}
                                        sx={{
                                            "& .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#d6d4d4",             // default
                                            },
                                            "&:hover .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "lightblue",         // on hover
                                            },
                                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "dodgerblue",        // on focus
                                            },
                                            color: "white", "& .MuiSelect-icon": {
                                                color: "white"
                                            },
                                            "& .MuiOutlinedInput-input": {
                                                padding: "8px 14px",   // top/bottom, left/right
                                            },
                                            minHeight: "36px"
                                        }}
                                        MenuProps={{
                                            PaperProps: {
                                                sx: {
                                                    bgcolor: "#252525",        // background of the dropdown
                                                    color: "white",          // text color inside dropdown
                                                }
                                            }
                                        }}
                                    >
                                        {fontFamilies.map((fontfam, index) => (
                                            <MenuItem key={index} value={fontfam.value}>{fontfam.label}</MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>

                                <FormControl>
                                    <InputLabel id="editor-theme-label"
                                        sx={{ color: "white", "&.Mui-focused": { color: "white" } }}
                                    >Theme</InputLabel>
                                    <Select
                                        labelId="editor-theme-label"
                                        id="editor-theme-select"
                                        value={theme}
                                        label="Theme"
                                        onChange={handleThemeChange}
                                        sx={{
                                            "& .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#d6d4d4",             // default
                                            },
                                            "&:hover .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "lightblue",         // on hover
                                            },
                                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "dodgerblue",        // on focus
                                            },
                                            color: "white", "& .MuiSelect-icon": {
                                                color: "white"
                                            },
                                            "& .MuiOutlinedInput-input": {
                                                padding: "8px 14px",   // top/bottom, left/right
                                            },
                                            minHeight: "36px"        // ensures smaller height
                                        }}
                                        MenuProps={{
                                            PaperProps: {
                                                sx: {
                                                    bgcolor: "#252525",        // background of the dropdown
                                                    color: "white",          // text color inside dropdown
                                                }
                                            }
                                        }}
                                    >
                                        {themes.map((themes, index) => (
                                            <MenuItem key={index} value={themes.value}>{themes.label}</MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EditorOptions