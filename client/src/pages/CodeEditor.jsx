import React, { useRef, useState } from 'react'
import Header from '../components/Header'
import Editor from '@monaco-editor/react';
import EditorOutput from '../components/EditorOutput';
import EditorOptions from '../components/EditorOptions';
import { LANGUAGE_BOILERPLATES } from '../constants';

const CodeEditor = () => {

  const editorRef = useRef()
  const [editorValue, setEditorValue] = useState('')
  const [theme, setTheme] = useState('vs-dark')
  const [fontSize, setFontSize] = useState(20)
  const [fontFamily, setFontFamily] = useState('Fira Code, monospace')
  const [language, setLanguage] = useState('javascript');

  const editorFocus = (editor) => {
    editorRef.current = editor;
    editor.focus();
  }

  return (
    <div>
      <Header />
      <EditorOptions
        setTheme={setTheme}
        setFontSize={setFontSize}
        setFontFamily={setFontFamily}
        setLanguage={setLanguage}
      />
      <div className="editor-code-output-wrapper flex">
        <Editor
          height="90vh"
          language={language}   // controlled, not defaultLanguage
          value={editorValue || LANGUAGE_BOILERPLATES[language.toLowerCase()] || "// No boilerplate available"}
          theme={theme}
          onChange={(value) => setEditorValue(value)}
          onMount={editorFocus}
          options={{
            fontSize,
            fontFamily,
            lineHeight: 28,
          }}
        />
        <EditorOutput />
      </div>
    </div>
  )
}

export default CodeEditor