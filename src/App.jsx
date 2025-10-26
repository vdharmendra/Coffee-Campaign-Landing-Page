import '@fontsource/roboto';
import { useState } from 'react';

import './App.css'
import Navbar from './assets/components/Navbar/Navbar';
import theme from './assets/theme.js';
import { ThemeProvider } from '@emotion/react';
import Hero from './assets/components/Hero/Hero.jsx';
import Card from './assets/components/Coffee/Coffee.jsx';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <ThemeProvider theme={theme} >
        <Navbar />
        <Hero />
        <Card />
        <h1>Popular Categories</h1>
      </ThemeProvider>
    </>
  )
}

export default App;
