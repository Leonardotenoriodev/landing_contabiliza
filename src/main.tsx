import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { registerWebMcpTools } from './webmcp';

const container = document.getElementById('root')!;
const normalizePath = (pathname: string) => pathname.replace(/\/+$/, '') || '/';
const prerenderedRoute = container.getAttribute('data-prerendered-route');
const currentPath = normalizePath(window.location.pathname);

if (
  container.hasChildNodes() &&
  prerenderedRoute &&
  normalizePath(prerenderedRoute) === currentPath
) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}

registerWebMcpTools();
