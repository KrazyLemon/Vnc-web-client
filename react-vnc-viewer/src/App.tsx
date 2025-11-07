import './App.css'
import { VncScreen } from 'react-vnc';
import React from 'react';

function App() {
  const ref = React.useRef<any>(null);

  return (
    <>
      <h1>Que pro soy</h1>
      <VncScreen 
        url='ws://localhost:5901'
        scaleViewport
        background="#000000"
        style={{
          width: '75vw',
          height: '75vh',
        }}
        ref={ref}
      />
    </>
  )
}

export default App
