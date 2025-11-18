import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { WattWizardApp } from './WattWizardApp'
import './app.css';
import { HeroUIProvider } from '@heroui/react';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HeroUIProvider>
      <WattWizardApp/>
    </HeroUIProvider>
  </StrictMode>,
)