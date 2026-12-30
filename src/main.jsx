import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'
import '@mantine/carousel/styles.css';
import './index.css'
import App from './App.jsx'

const savedTheme = localStorage.getItem('theme') || 'system'
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
const resolvedTheme = savedTheme === 'system'
  ? (prefersDark ? 'dark' : 'light')
  : savedTheme
document.documentElement.dataset.theme = resolvedTheme



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MantineProvider forceColorScheme={resolvedTheme}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MantineProvider>
  </StrictMode>,
)
