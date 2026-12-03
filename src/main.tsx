import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ZaraOfficialChatEmbed} from './components/ZaraOfficialChatEmbed.tsx';
import './index.css';

const isChatEmbed =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('embed') === 'zara-ai';

createRoot(document.getElementById('root')!).render(
  isChatEmbed ? <ZaraOfficialChatEmbed /> : <App />,
);
