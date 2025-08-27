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
  const [fontSize, setFontSize] = useState(20)
  const [fontFamily, setFontFamily] = useState('Fira Code, monospace')
  const [language, setLanguage] = useState('javascript');

  // Responsive state
  const [activeTab, setActiveTab] = useState('editor');
  const [isMobile, setIsMobile] = useState(false);
  // const [isTablet, setIsTablet] = useState(false);

  // Load mobile tab state from localStorage
  useEffect(() => {
    try {
      const savedTab = localStorage.getItem('codenest:codeEditor:activeTab');
      if (savedTab && ['editor', 'output'].includes(savedTab)) {
        setActiveTab(savedTab);
      }
    } catch (error) {
      console.warn('Failed to load mobile tab state:', error);
    }
  }, []);

  // Handle viewport changes with better breakpoints
  useEffect(() => {
    const checkViewport = () => {
      const width = window.innerWidth;
      const mobile = width < 768;
      // const tablet = width >= 768 && width < 1024;

      setIsMobile(mobile);
      // setIsTablet(tablet);
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // Persist mobile tab selection
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    try {
      localStorage.setItem('codenest:codeEditor:activeTab', tab);
    } catch (error) {
      console.warn('Failed to save mobile tab state:', error);
    }
  };

  const editorFocus = (editor) => {
    editorRef.current = editor;
    editor.focus();
  }

  // Get current boilerplate when language changes
  useEffect(() => {
    const langobj = LANGUAGE_BOILERPLATES.find((ev) => ev.name === language.toLowerCase());
    const boilerplate = langobj ? langobj.boilerplate : "// No boilerplate available";
    setEditorValue(boilerplate);
  }, [language]);

  useEffect(() => {
    // Disable page scroll
    document.body.style.overflow = "hidden";
    return () => {
      // Re-enable scroll when leaving
      document.body.style.overflow = "auto";
    };
  }, []);

  const EditorComponent = (
    <div className="h-full flex flex-col">
      <Editor
        height="100%"
        language={language}
        value={editorValue || LANGUAGE_BOILERPLATES[language.toLowerCase()] || "// No boilerplate available"}
        theme={theme}
        onChange={(value) => setEditorValue(value)}
        onMount={editorFocus}
        options={{
          fontSize,
          fontFamily,
          lineHeight: 28,
          minimap: { enabled: !isMobile },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          wordWrap: isMobile ? 'on' : 'off',
        }}
      />
    </div>
  );

  const OutputComponent = (
    <div className="h-full">
      <EditorOutput code={editorValue} language={language} />
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      <Header />
      <EditorOptions
        theme={theme}
        setTheme={setTheme}
        fontSize={fontSize}
        setFontSize={setFontSize}
        fontFamily={fontFamily}
        setFontFamily={setFontFamily}
        language={language}
        setLanguage={setLanguage}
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
            defaultWidth={window.innerWidth >= 1024 ? 60 : 70} // More space for editor on tablet
            minWidth={40}
            maxWidth={80}
            storageKey="codenest:codeEditor:splitterWidth"
            collapsedStorageKey="codenest:codeEditor:outputCollapsed"
          />
        )}
      </div>
    </div>
  )
}

export default CodeEditor