import { AboutPage } from './pages/AboutPage';
import { GamesPage } from './pages/GamesPage';
const ABOUT_PATH = '/about';
export function App() {
  return window.location.pathname === ABOUT_PATH ? <AboutPage /> : <GamesPage />;
}
