import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FaChartPie,
    FaWallet,
    FaExchangeAlt,
    FaRegCalendarAlt,
    FaCreditCard,
    FaUniversity,
    FaMoneyCheckAlt,
    FaHome,
    FaCar,
    FaChartLine,
    FaHandHoldingUsd,
    FaFileInvoiceDollar,
    FaChartBar,
    FaPiggyBank,
    FaRegListAlt,
    FaChevronDown,
    FaChevronRight,
} from 'react-icons/fa';

interface SidebarProps {
    collapsed: boolean;
    onToggle: () => void;
}

type SectionKey = 'accounts' | 'assets' | 'analysis';

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
    const navigate = useNavigate();
    
    const [expandedSections, setExpandedSections] = useState<Record<SectionKey, boolean>>({
        accounts: true,
        assets: true,
        analysis: true,
    });

    const toggleSection = (section: SectionKey) => {
        if (collapsed) return;
        setExpandedSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    const navigateTo = (path: string) => {
        navigate(path);
    };

    return (
        <aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
            <button className="collapse-btn" onClick={onToggle}>
                {collapsed ? '→' : '←'}
            </button>
            <nav>
                <ul className="sidebar-menu">
                    {/* Main Navigation */}
                    <li className="sidebar-item" onClick={() => navigateTo('/')}>
                        <span className="sidebar-icon">
                            <FaChartPie />
                        </span>
                        {!collapsed && <span className="sidebar-text">Dashboard</span>}
                    </li>

                    {/* Budget Management */}
                    <li className="sidebar-item">
                        <span className="sidebar-icon">
                            <FaWallet />
                        </span>
                        {!collapsed && <span className="sidebar-text">Budgets</span>}
                    </li>
                    <li className="sidebar-item">
                        <span className="sidebar-icon">
                            <FaExchangeAlt />
                        </span>
                        {!collapsed && <span className="sidebar-text">Transactions</span>}
                    </li>
                    <li className="sidebar-item">
                        <span className="sidebar-icon">
                            <FaRegCalendarAlt />
                        </span>
                        {!collapsed && <span className="sidebar-text">Bills & Recurring</span>}
                    </li>

					{/* Accounts Section */}
					{!collapsed && (
						<li className="sidebar-section-header" onClick={() => toggleSection('accounts')}>
							<div className="section-header-content">
								<span className="section-title">Accounts</span>
								<span className="section-toggle">
									{expandedSections.accounts ? <FaChevronDown /> : <FaChevronRight />}
								</span>
							</div>
						</li>
					)}

					{!collapsed && expandedSections.accounts && (
						<>
							<li className="sidebar-item nested-item">
								<span className="sidebar-icon">
									<FaUniversity />
								</span>
								<span className="sidebar-text">Bank Accounts</span>
							</li>
							<li className="sidebar-item nested-item">
								<span className="sidebar-icon">
									<FaCreditCard />
								</span>
								<span className="sidebar-text">Credit Cards</span>
							</li>
							<li className="sidebar-item nested-item">
								<span className="sidebar-icon">
									<FaMoneyCheckAlt />
								</span>
								<span className="sidebar-text">Loans</span>
							</li>
							<li className="sidebar-item nested-item">
								<span className="sidebar-icon">
									<FaPiggyBank />
								</span>
								<span className="sidebar-text">Savings</span>
							</li>
						</>
					)}

					{/* Assets Section */}
					{!collapsed && (
						<li className="sidebar-section-header" onClick={() => toggleSection('assets')}>
							<div className="section-header-content">
								<span className="section-title">Assets</span>
								<span className="section-toggle">
									{expandedSections.assets ? <FaChevronDown /> : <FaChevronRight />}
								</span>
							</div>
						</li>
					)}

					{!collapsed && expandedSections.assets && (
						<>
							<li className="sidebar-item nested-item">
								<span className="sidebar-icon">
									<FaHome />
								</span>
								<span className="sidebar-text">Real Estate</span>
							</li>
							<li className="sidebar-item nested-item">
								<span className="sidebar-icon">
									<FaCar />
								</span>
								<span className="sidebar-text">Vehicles</span>
							</li>
							<li className="sidebar-item nested-item">
								<span className="sidebar-icon">
									<FaChartLine />
								</span>
								<span className="sidebar-text">Investments</span>
							</li>
						</>
					)}

					{/* Analysis Section */}
					{!collapsed && (
						<li className="sidebar-section-header" onClick={() => toggleSection('analysis')}>
							<div className="section-header-content">
								<span className="section-title">Analysis</span>
								<span className="section-toggle">
									{expandedSections.analysis ? <FaChevronDown /> : <FaChevronRight />}
								</span>
							</div>
						</li>
					)}

					{!collapsed && expandedSections.analysis && (
						<>
							<li className="sidebar-item nested-item">
								<span className="sidebar-icon">
									<FaChartBar />
								</span>
								<span className="sidebar-text">Reports</span>
							</li>
							<li className="sidebar-item nested-item">
								<span className="sidebar-icon">
									<FaHandHoldingUsd />
								</span>
								<span className="sidebar-text">Income</span>
							</li>
							<li className="sidebar-item nested-item">
								<span className="sidebar-icon">
									<FaFileInvoiceDollar />
								</span>
								<span className="sidebar-text">Expenses</span>
							</li>
							<li className="sidebar-item nested-item">
								<span className="sidebar-icon">
									<FaRegListAlt />
								</span>
								<span className="sidebar-text">Goals</span>
							</li>
						</>
					)}
				</ul>
			</nav>
		</aside>
	);
};

export default Sidebar;
