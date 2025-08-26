import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import './styles/app.css';

function App() {
	const [collapsed, setCollapsed] = useState(false);

	const [isDarkMode, setIsDarkMode] = useState(() => {
		const savedTheme = localStorage.getItem('theme');
		if (savedTheme) {
			return savedTheme === 'dark';
		}
		return window.matchMedia('(prefers-color-scheme: dark)').matches;
	});

	useEffect(() => {
		document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
		localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
	}, [isDarkMode]);

	const toggleTheme = () => setIsDarkMode((prev) => !prev);

	return (
		<div className={`dashboard-container ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
			<Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
			<Dashboard title="Dashboard" isDarkMode={isDarkMode} onThemeToggle={toggleTheme} />
		</div>
	);
}

export default App;
