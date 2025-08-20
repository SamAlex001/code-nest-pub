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

    return (
        <div>
            <div className="editor-options">
                {/* Select Editor Theme */}
                <label htmlFor="editor-theme">Theme: </label>
                <select name="theme" id="editor-theme" defaultValue={"vs-dark"}
                    onChange={(e) => handleThemeChange(e)}
                >
                    <option value="vs-dark">VS-Dark</option>
                    <option value="vs">Light</option>
                    <option value="hc-black">HC-Black</option>
                    <option value="hc-light">HC-Light</option>
                </select>

                {/* Select Font Size */}
                <label htmlFor="editor-fontSize">Font Size: </label>
                <select name="fontSize" id="editor-fontSize" defaultValue={20}
                    onChange={(e) => handleFontSizeChange(e)}
                >
                    {
                        fontSize.map((size, index) => (
                            <option key={index} value={size}>{size} px</option>
                        ))
                    }
                </select>

                {/* Select Editor Font Family */}
                <label htmlFor="editor-fontFamily">Font Style: </label>
                <select name="fontFamily" id="editor-fontFamily" defaultValue={"Fira Code, monospace"}
                    onChange={(e) => handleFontFamilyChange(e)}
                >
                    {
                        fontFamily.map((fontfamily, index) => (
                            <option key={index} value={fontfamily}>{fontfamily}</option>
                        ))
                    }
                </select>

                {/* Select Editor Language */}
                <label htmlFor="editor-language">Language: </label>
                <select name="language" id="editor-language" defaultValue={"javascript"}
                    onChange={(e) => handleLanguageChange(e)}
                >
                    {
                        language.map((language, index) => (
                            <option key={index} value={language}>{language}</option>
                        ))
                    }
                </select>
            </div>
        </div>
    )
}

export default EditorOptions