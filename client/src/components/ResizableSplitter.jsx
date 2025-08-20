import React, { useState, useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ResizableSplitter = ({ 
  leftPanel, 
  rightPanel, 
  defaultWidth = 60,
  minWidth = 40,
  maxWidth = 80,
  storageKey = 'codenest:splitter:width',
  collapsedStorageKey = 'codenest:splitter:collapsed',
  isMobile = false,
  isTablet = false
}) => {
  const [leftWidth, setLeftWidth] = useState(defaultWidth);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const splitterRef = useRef(null);
  const containerRef = useRef(null);
  const debounceRef = useRef(null);
  const [touchStart, setTouchStart] = useState(null);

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
    }, isTablet ? 100 : 150);
  }, [storageKey, collapsedStorageKey]);

  const handleMouseDown = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleTouchStart = useCallback((e) => {
    const touch = e.touches[0];
    setTouchStart({ x: touch.clientX, y: touch.clientY });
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

  const handleTouchMove = useCallback((e) => {
    if (!isDragging || !containerRef.current || !touchStart) return;
    
    e.preventDefault();
    const touch = e.touches[0];
    const containerRect = containerRef.current.getBoundingClientRect();
    const newLeftWidth = ((touch.clientX - containerRect.left) / containerRect.width) * 100;
    
    const clampedWidth = Math.min(Math.max(newLeftWidth, minWidth), maxWidth);
    setLeftWidth(clampedWidth);
    persistState(clampedWidth, isCollapsed);
  }, [isDragging, touchStart, minWidth, maxWidth, persistState, isCollapsed]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
    setTouchStart(null);
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const step = isTablet ? 3 : 5;
      const newWidth = Math.max(leftWidth - step, minWidth);
      setLeftWidth(newWidth);
      persistState(newWidth, isCollapsed);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      const step = isTablet ? 3 : 5;
      const newWidth = Math.min(leftWidth + step, maxWidth);
      setLeftWidth(newWidth);
      persistState(newWidth, isCollapsed);
    }
  }, [leftWidth, minWidth, maxWidth, persistState, isCollapsed, isTablet]);

  const toggleCollapse = useCallback(() => {
    const newCollapsed = !isCollapsed;
    setIsCollapsed(newCollapsed);
    persistState(leftWidth, newCollapsed);
  }, [isCollapsed, leftWidth, persistState]);

  // Global mouse and touch events
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleTouchEnd);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
      document.body.style.touchAction = 'none';
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        document.body.style.touchAction = '';
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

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
          relative flex-shrink-0 bg-gray-600 
          hover:bg-gray-500 active:bg-blue-500
          transition-colors duration-200 cursor-col-resize
          touch-manipulation select-none
          ${isDragging ? 'bg-blue-500 dark:bg-blue-400' : ''}
          ${isCollapsed ? (isTablet ? 'w-6' : 'w-8') : (isTablet ? 'w-0.5' : 'w-1')}
        `}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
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
            ${isTablet ? 'w-5 h-5' : 'w-6 h-6'} bg-gray-700 text-white
            rounded-full flex items-center justify-center
            hover:bg-gray-600 active:bg-gray-800 transition-colors duration-200
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
            touch-manipulation
            ${isCollapsed ? 'opacity-100' : (isTablet ? 'opacity-70 hover:opacity-100' : 'opacity-0 hover:opacity-100')}
          `}
          aria-label={isCollapsed ? 'Expand output panel' : 'Collapse output panel'}
        >
          {isCollapsed ? (
            <ChevronLeft className={`${isTablet ? 'w-2.5 h-2.5' : 'w-3 h-3'}`} />
          ) : (
            <ChevronRight className={`${isTablet ? 'w-2.5 h-2.5' : 'w-3 h-3'}`} />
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