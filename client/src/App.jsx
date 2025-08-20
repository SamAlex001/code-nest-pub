import "./App.css";
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import CodeEditor from "./pages/CodeEditor";
import Contact from "./pages/Contact";

export const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/editor" element={<CodeEditor />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App;