import React, { useRef, useState, useEffect } from 'react'
import Header from '../components/Header'
import Editor from '@monaco-editor/react';
import EditorOutput from '../components/EditorOutput';
import EditorOptions from '../components/EditorOptions';
import ResizableSplitter from '../components/ResizableSplitter';
import MobileTabs from '../components/MobileTabs';
import { LANGUAGE_BOILERPLATES } from '../constants';

const CodeEditor = () => {
  const editorRef = useRef()
  const [editorValue, setEditorValue] = useState('')
  const [theme, setTheme] = useState('vs-dark')
  const [fontSize, setFontSize] = useState(16)
  const [fontFamily, setFontFamily] = useState('Fira Code, monospace')
  const [language, setLanguage] = useState('javascript');
  
  // Mobile state
  const [activeTab, setActiveTab] = useState('editor');
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  // Load mobile tab state from localStorage
  useEffect(() => {
    try {
      const savedTab = localStorage.getItem('codenest:codeEditor:activeTab');
      if (savedTab && ['editor', 'output'].includes(savedTab)) {
        setActiveTab(savedTab);
      }
      
      // Load responsive font size
      const savedFontSize = localStorage.getItem('codenest:codeEditor:fontSize');
      if (savedFontSize) {
        setFontSize(parseInt(savedFontSize));
      }
    } catch (error) {
      console.warn('Failed to load mobile tab state:', error);
    }
  }, []);

  // Handle viewport changes
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      setIsTablet(tablet);
      
      // Adjust font size based on viewport
      if (mobile && fontSize > 18) {
        setFontSize(14);
      } else if (tablet && fontSize < 16) {
        setFontSize(16);
      }
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, [fontSize]);

  // Persist mobile tab selection
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    try {
      localStorage.setItem('codenest:codeEditor:activeTab', tab);
    } catch (error) {
      console.warn('Failed to save mobile tab state:', error);
    }
  };

  // Persist font size changes
  const handleFontSizeChange = (newFontSize) => {
    setFontSize(newFontSize);
    try {
      localStorage.setItem('codenest:codeEditor:fontSize', newFontSize.toString());
    } catch (error) {
      console.warn('Failed to save font size:', error);
    }
  };

  const editorFocus = (editor) => {
    editorRef.current = editor;
    editor.focus();
  }

  // Get current boilerplate when language changes
  useEffect(() => {
    if (!editorValue) {
      setEditorValue(LANGUAGE_BOILERPLATES[language.toLowerCase()] || "// No boilerplate available");
    }
  }, [language, editorValue]);

  // Calculate responsive editor options
  const getEditorOptions = () => ({
    fontSize: isMobile ? Math.max(fontSize - 2, 12) : fontSize,
    fontFamily,
    lineHeight: isMobile ? 1.4 : 1.6,
    minimap: { enabled: !isMobile && !isTablet },
    scrollBeyondLastLine: false,
    automaticLayout: true,
    wordWrap: isMobile ? 'on' : 'bounded',
    wordWrapColumn: isMobile ? 80 : 120,
    lineNumbers: isMobile ? 'off' : 'on',
    folding: !isMobile,
    renderLineHighlight: isMobile ? 'none' : 'line',
    contextmenu: !isMobile,
    quickSuggestions: !isMobile,
    parameterHints: { enabled: !isMobile },
    suggestOnTriggerCharacters: !isMobile,
    acceptSuggestionOnEnter: isMobile ? 'off' : 'on',
    tabCompletion: isMobile ? 'off' : 'on',
    wordBasedSuggestions: !isMobile,
    // Touch-friendly settings
    mouseWheelZoom: true,
    smoothScrolling: true,
    cursorBlinking: 'smooth',
    cursorSmoothCaretAnimation: true,
  });

  const EditorComponent = (
    <div className="h-full flex flex-col">
      <Editor
        height="100%"
        language={language}
        value={editorValue || LANGUAGE_BOILERPLATES[language.toLowerCase()] || "// No boilerplate available"}
        theme={theme}
        onChange={(value) => setEditorValue(value)}
        onMount={editorFocus}
        options={getEditorOptions()}
      />
    </div>
  );

  const OutputComponent = (
    <div className="h-full">
      <EditorOutput 
        code={editorValue} 
        language={language} 
        isMobile={isMobile}
        isTablet={isTablet}
      />
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-gray-900 overflow-hidden">
      <Header />
      <EditorOptions
        theme={theme}
        fontSize={fontSize}
        fontFamily={fontFamily}
        language={language}
        setTheme={setTheme}
        setFontSize={handleFontSizeChange}
        setFontFamily={setFontFamily}
        setLanguage={setLanguage}
        isMobile={isMobile}
        isTablet={isTablet}
      />
      
      <div className="flex-1 overflow-hidden">
        {isMobile ? (
          // Mobile: Tabbed interface
          <div className="h-full flex flex-col">
            <MobileTabs activeTab={activeTab} onTabChange={handleTabChange} />
            <div className="flex-1 overflow-hidden">
              <div
                id="editor-panel"
                role="tabpanel"
                aria-labelledby="editor-tab"
                className={`h-full ${activeTab === 'editor' ? 'block' : 'hidden'}`}
              >
                {EditorComponent}
              </div>
              <div
                id="output-panel"
                role="tabpanel"
                aria-labelledby="output-tab"
                className={`h-full ${activeTab === 'output' ? 'block' : 'hidden'}`}
              >
                {OutputComponent}
              </div>
            </div>
          </div>
        ) : (
          // Desktop/Tablet: Resizable split view
          <ResizableSplitter
            leftPanel={EditorComponent}
            rightPanel={OutputComponent}
            defaultWidth={isTablet ? 70 : 60}
            minWidth={40}
            maxWidth={80}
            storageKey="codenest:codeEditor:splitterWidth"
            collapsedStorageKey="codenest:codeEditor:outputCollapsed"
            isMobile={isMobile}
            isTablet={isTablet}
          />
        )}
      </div>
    </div>
  )
}

export default CodeEditor