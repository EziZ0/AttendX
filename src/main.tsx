import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ContextProvider } from '@epam/uui-core';
import '@epam/uui-components/styles.css';
import '@epam/uui/styles.css';
import '@epam/assets/css/theme/theme_promo.css';
import './app.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
    <HashRouter>
        <ContextProvider onInitCompleted={ () => {} }>
            <App />
        </ContextProvider>
    </HashRouter>,
);
