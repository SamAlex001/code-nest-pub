import React, { useState } from 'react'
import Header from '../components/Header'
import Editor from '@monaco-editor/react';
import EditorOptions from '../components/EditorOptions';

const CodeEditor = () => {

  const [theme, setTheme] = useState('vs-dark')
  const [fontSize, setFontSize] = useState(20)
  const [fontFamily, setFontFamily] = useState('Fira Code, monospace')
  const [language, setLanguage] = useState('javascript');


  return (
    <div>
      <Header />
      <EditorOptions
        setTheme={setTheme}
        setFontSize={setFontSize}
        setFontFamily={setFontFamily}
        setLanguage={setLanguage}
      />
      <Editor
        height="90vh"
        defaultLanguage='javascript'
        language={language}
        defaultValue="// Code here"
        theme={theme}
        options={{
          fontSize: `${fontSize}`,
          fontFamily: `${fontFamily}`,
          lineHeight: 28,
        }}
      />
    </div>
  )
}

export default CodeEditor