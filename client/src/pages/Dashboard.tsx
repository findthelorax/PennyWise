import React from 'react';
import Header from '../components/Header';

interface DashboardProps {
	title?: string;
	isDarkMode: boolean;
	onThemeToggle: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ title = 'Dashboard', isDarkMode, onThemeToggle }) => (
	<main className="main-content">
		<Header title={title} isDarkMode={isDarkMode} onThemeToggle={onThemeToggle} />
		<div className="dashboard-content"></div>
	</main>
);

export default Dashboard;
