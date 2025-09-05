import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBell, FaCog, FaSun, FaMoon } from 'react-icons/fa';
import { GiPlagueDoctorProfile } from "react-icons/gi";

interface HeaderProps {
    title: string;
    isDarkMode?: boolean;
    onThemeToggle?: () => void;
}

const Header = ({ title, isDarkMode = false, onThemeToggle }: HeaderProps) => {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        }

        if (isProfileOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isProfileOpen]);

    const goToNotifications = () => {
        navigate('/notifications');
    };

    return (
        <header className="dashboard-header">
            <div className="header-title">
                <h1>{title}</h1>
            </div>

            <div className="header-actions">
                {onThemeToggle && (
                    <button
                        className="icon-button"
                        onClick={onThemeToggle}
                        aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        {isDarkMode ? <FaSun /> : <FaMoon />}
                    </button>
                )}

                <button 
                    className="icon-button" 
                    aria-label="Notifications"
                    onClick={goToNotifications}
                >
                    <FaBell />
                </button>

                <button className="icon-button" aria-label="Settings">
                    <FaCog />
                </button>

                <div className="user-profile" ref={profileRef}>
                    <button
                        className="avatar-button"
                        onClick={() => setIsProfileOpen((prev) => !prev)}
                        aria-expanded={isProfileOpen}
                        aria-haspopup="true"
                    >
                        <GiPlagueDoctorProfile className="avatar" />
                    </button>

                    {isProfileOpen && (
                        <div className="dropdown-menu" role="menu">
                            <button className="dropdown-item" role="menuitem">
                                Profile
                            </button>
                            <button className="dropdown-item" role="menuitem">
                                Account
                            </button>
                            <button className="dropdown-item" role="menuitem">
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;