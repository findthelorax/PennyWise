import React from 'react';

interface SidebarProps {
	collapsed: boolean;
	onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => (
	<aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
		<button className="collapse-btn" onClick={onToggle}>
			{collapsed ? '→' : '←'}
		</button>
		<nav>
			<ul className="sidebar-menu">
				<li className="sidebar-item">
					<span className="sidebar-icon">📊</span>
					{!collapsed && <span className="sidebar-text">Dashboard</span>}
				</li>
				<li className="sidebar-item">
					<span className="sidebar-icon">💰</span>
					{!collapsed && <span className="sidebar-text">Budgets</span>}
				</li>
				<li className="sidebar-item">
					<span className="sidebar-icon">💳</span>
					{!collapsed && <span className="sidebar-text">Transactions</span>}
				</li>
				<li className="sidebar-item">
					<span className="sidebar-icon">⚙️</span>
					{!collapsed && <span className="sidebar-text">Settings</span>}
				</li>
			</ul>
		</nav>
	</aside>
);

export default Sidebar;
