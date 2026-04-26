// Point d'entrée de l'application React.
// Intègre Redux (Provider) et Apollo (ApolloProvider).
// Monte le composant racine <App /> dans le DOM.


import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
//import { ApolloProvider } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { BrowserRouter } from 'react-router-dom';
import { store } from './app/store';
import { apolloClient } from './api/apolloClient';
import App from './App';
import './styles/layout.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <ApolloProvider client={apolloClient}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ApolloProvider>
    </Provider>
  </React.StrictMode>
);