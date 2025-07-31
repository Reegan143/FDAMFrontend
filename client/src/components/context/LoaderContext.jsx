// LoaderContext.js
import React, { createContext, useContext, useState, useCallback } from 'react';
import { ClipLoader } from 'react-spinners';

const LoaderContext = createContext();

export const useLoader = () => useContext(LoaderContext);

export const LoaderProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);

  const loadStart = useCallback(() => setLoading(true), []);
  const loadStop = useCallback(() => setLoading(false), []);

  return (
    <LoaderContext.Provider value={{ loading, loadStart, loadStop }}>
      {children}
      {loading && (
        <div
          className="global-loader"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.5)',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
        >
          <ClipLoader color="#fff" size={60} />
        </div>
      )}
    </LoaderContext.Provider>
  );
};
