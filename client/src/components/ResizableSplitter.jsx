import React, { useState, useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ResizableSplitter = ({ 
  leftPanel, 
  rightPanel, 
  defaultWidth = 60,
  minWidth = 40,
  maxWidth = 80,
  storageKey = 'codenest:splitter:width',
  collapsedStorageKey = 'codenest:splitter:collapsed'
}) => {
  const [leftWidth, setLeftWidth] = useState(defaultWidth);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const splitterRef = useRef(null);
  const containerRef = useRef(null);
  const debounceRef = useRef(null);

  // Load persisted state
  useEffect(() => {
    try {
      const savedWidth = localStorage.getItem(storageKey);
      const savedCollapsed = localStorage.getItem(collapsedStorageKey);
      
      if (savedWidth) {
        const width = parseFloat(savedWidth);
        if (width >= minWidth && width <= maxWidth) {
          setLeftWidth(width);
        }
      }
      
      if (savedCollapsed) {
        setIsCollapsed(JSON.parse(savedCollapsed));
      }
    } catch (error) {
      console.warn('Failed to load splitter state:', error);
    }
  }, [storageKey, collapsedStorageKey, minWidth, maxWidth]);

  // Debounced persistence
  const persistState = useCallback((width, collapsed) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      try {
        localStorage.setItem(storageKey, width.toString());
        localStorage.setItem(collapsedStorageKey, JSON.stringify(collapsed));
      } catch (error) {
        console.warn('Failed to persist splitter state:', error);
      }
    }, 150);
  }, [storageKey, collapsedStorageKey]);

  const handleMouseDown = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const newLeftWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
    
    const clampedWidth = Math.min(Math.max(newLeftWidth, minWidth), maxWidth);
    setLeftWidth(clampedWidth);
    persistState(clampedWidth, isCollapsed);
  }, [isDragging, minWidth, maxWidth, persistState, isCollapsed]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const newWidth = Math.max(leftWidth - 5, minWidth);
      setLeftWidth(newWidth);
      persistState(newWidth, isCollapsed);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      const newWidth = Math.min(leftWidth + 5, maxWidth);
      setLeftWidth(newWidth);
      persistState(newWidth, isCollapsed);
    }
  }, [leftWidth, minWidth, maxWidth, persistState, isCollapsed]);

  const toggleCollapse = useCallback(() => {
    const newCollapsed = !isCollapsed;
    setIsCollapsed(newCollapsed);
    persistState(leftWidth, newCollapsed);
  }, [isCollapsed, leftWidth, persistState]);

  // Global mouse events
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const rightWidth = isCollapsed ? 0 : (100 - leftWidth);

  return (
    <div ref={containerRef} className="flex h-full w-full">
      {/* Left Panel */}
      <div 
        className="flex-shrink-0 overflow-hidden"
        style={{ width: `${isCollapsed ? 100 : leftWidth}%` }}
      >
        {leftPanel}
      </div>

      {/* Splitter */}
      <div
        ref={splitterRef}
        className={`
          relative flex-shrink-0 bg-gray-300 dark:bg-gray-600 
          hover:bg-gray-400 dark:hover:bg-gray-500 
          transition-colors duration-200 cursor-col-resize
          ${isDragging ? 'bg-blue-500 dark:bg-blue-400' : ''}
          ${isCollapsed ? 'w-8' : 'w-1'}
        `}
        onMouseDown={handleMouseDown}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="separator"
        aria-orientation="vertical"
        aria-expanded={!isCollapsed}
        aria-label={isCollapsed ? 'Expand output panel' : 'Resize panels'}
      >
        {/* Collapse/Expand Button */}
        <button
          onClick={toggleCollapse}
          className={`
            absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
            w-6 h-6 bg-gray-700 dark:bg-gray-300 text-white dark:text-gray-800
            rounded-full flex items-center justify-center
            hover:bg-gray-600 dark:hover:bg-gray-400 transition-colors duration-200
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
            ${isCollapsed ? 'opacity-100' : 'opacity-0 hover:opacity-100'}
          `}
          aria-label={isCollapsed ? 'Expand output panel' : 'Collapse output panel'}
        >
          {isCollapsed ? (
            <ChevronLeft className="w-3 h-3" />
          ) : (
            <ChevronRight className="w-3 h-3" />
          )}
        </button>
      </div>

      {/* Right Panel */}
      <div 
        className={`
          flex-1 overflow-hidden transition-all duration-300 ease-in-out
          ${isCollapsed ? 'w-0 opacity-0' : 'opacity-100'}
        `}
        style={{ width: `${rightWidth}%` }}
      >
        {!isCollapsed && rightPanel}
      </div>
    </div>
  );
};

export default ResizableSplitter;