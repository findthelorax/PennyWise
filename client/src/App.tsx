import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import NotificationsPage from './pages/NotificationsPage';
import NotificationToast from './components/NotificationToast';
import './styles/app.css';
import './styles/notifications.css';
import 'react-toastify/dist/ReactToastify.css';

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
		<div
			className={`dashboard-container ${isDarkMode ? 'dark-mode' : 'light-mode'}`}
			data-theme={isDarkMode ? 'dark' : 'light'}
		>
			<Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
			<div className="main-content">
				<Header
					title={getPageTitle(window.location.pathname)}
					isDarkMode={isDarkMode}
					onThemeToggle={toggleTheme}
				/>
				<Routes>
					<Route path="/" element={<Dashboard />} />
					<Route path="/notifications" element={<NotificationsPage />} />
				</Routes>
			</div>
			<NotificationToast />
		</div>
	);
}

const getPageTitle = (pathname: string): string => {
	switch (pathname) {
		case '/notifications':
			return 'Notifications';
		case '/':
			return 'Dashboard';
		default:
			return 'PennyWise';
	}
};

export default App;
