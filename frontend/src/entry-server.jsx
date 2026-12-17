import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export function render(pageKey) {
  return renderToString(
    <StrictMode>
      <App initialPage={pageKey} />
    </StrictMode>
  );
}
