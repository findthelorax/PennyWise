import { useState, useMemo } from 'react';
import { format } from 'date-fns';
import { useNotificationStore } from '../stores/notificationStore';
import type { Notification } from '../stores/notificationStore';
import { FaBell, FaCheck, FaTrash, FaFilter, FaSortAmountDown, FaSortAmountUp } from 'react-icons/fa';

type SortField = 'date' | 'type' | 'read';
type SortOrder = 'asc' | 'desc';

const NotificationsPage = () => {
	const { notifications, markAsRead, markAllAsRead, deleteNotification, deleteAllNotifications } =
		useNotificationStore();
	const [filter, setFilter] = useState<string>('all');
	const [sortField, setSortField] = useState<SortField>('date');
	const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

	const categories = useMemo(() => {
		const categoriesSet = new Set(['all']);
		notifications.forEach((notification) => {
			if (notification.category) {
				categoriesSet.add(notification.category);
			}
		});
		return Array.from(categoriesSet);
	}, [notifications]);

	const filteredNotifications = useMemo(() => {
		let filtered = [...notifications];

		if (filter !== 'all') {
			filtered = filtered.filter((notification) => notification.category === filter);
		}

		filtered.sort((a, b) => {
			if (sortField === 'date') {
				return sortOrder === 'desc'
					? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
					: new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
			} else if (sortField === 'type') {
				return sortOrder === 'desc' ? b.type.localeCompare(a.type) : a.type.localeCompare(b.type);
			} else if (sortField === 'read') {
				if (sortOrder === 'desc') {
					return a.isRead === b.isRead ? 0 : a.isRead ? 1 : -1;
				} else {
					return a.isRead === b.isRead ? 0 : a.isRead ? -1 : 1;
				}
			}
			return 0;
		});

		return filtered;
	}, [notifications, filter, sortField, sortOrder]);

	const toggleSort = (field: SortField) => {
		if (sortField === field) {
			setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
		} else {
			setSortField(field);
			setSortOrder('desc');
		}
	};

	return (
		<div className="notifications-page">
			<div className="notifications-header">
				<h1>
					<FaBell /> Notifications
				</h1>
				<div className="notifications-actions">
					<button onClick={markAllAsRead} className="btn btn-primary">
						<FaCheck /> Mark All as Read
					</button>
					<button onClick={deleteAllNotifications} className="btn btn-danger">
						<FaTrash /> Clear All
					</button>
				</div>
			</div>

			<div className="notifications-filters">
				<div className="filter-group">
					<label>
						<FaFilter /> Filter by:{' '}
					</label>
					<select value={filter} onChange={(e) => setFilter(e.target.value)}>
						{categories.map((category) => (
							<option key={category} value={category}>
								{category.charAt(0).toUpperCase() + category.slice(1)}
							</option>
						))}
					</select>
				</div>

				<div className="sort-buttons">
					<button
						onClick={() => toggleSort('date')}
						className={`sort-btn ${sortField === 'date' ? 'active' : ''}`}
					>
						{sortField === 'date' && sortOrder === 'desc' ? <FaSortAmountDown /> : <FaSortAmountUp />} Date
					</button>
					<button
						onClick={() => toggleSort('type')}
						className={`sort-btn ${sortField === 'type' ? 'active' : ''}`}
					>
						{sortField === 'type' && sortOrder === 'desc' ? <FaSortAmountDown /> : <FaSortAmountUp />} Type
					</button>
					<button
						onClick={() => toggleSort('read')}
						className={`sort-btn ${sortField === 'read' ? 'active' : ''}`}
					>
						{sortField === 'read' && sortOrder === 'desc' ? <FaSortAmountDown /> : <FaSortAmountUp />} Read
						Status
					</button>
				</div>
			</div>

			<div className="notifications-list">
				{filteredNotifications.length === 0 ? (
					<div className="empty-state">
						<p>No notifications found.</p>
					</div>
				) : (
					filteredNotifications.map((notification) => (
						<NotificationItem
							key={notification.id}
							notification={notification}
							onMarkAsRead={markAsRead}
							onDelete={deleteNotification}
						/>
					))
				)}
			</div>
		</div>
	);
};

interface NotificationItemProps {
	notification: Notification;
	onMarkAsRead: (id: string) => void;
	onDelete: (id: string) => void;
}

const NotificationItem = ({ notification, onMarkAsRead, onDelete }: NotificationItemProps) => {
	return (
		<div className={`notification-item ${notification.isRead ? 'read' : 'unread'} ${notification.type}`}>
			<div className="notification-content" onClick={() => !notification.isRead && onMarkAsRead(notification.id)}>
				<div className="notification-header">
					<h3>{notification.title}</h3>
					<span className="notification-time">
						{format(new Date(notification.createdAt), 'MMM d, yyyy h:mm a')}
					</span>
				</div>
				<p className="notification-message">{notification.message}</p>
				{notification.category && <span className="notification-category">{notification.category}</span>}
			</div>
			<div className="notification-actions">
				{!notification.isRead && (
					<button className="btn-mark-read" onClick={() => onMarkAsRead(notification.id)}>
						<FaCheck />
					</button>
				)}
				<button className="btn-delete" onClick={() => onDelete(notification.id)}>
					<FaTrash />
				</button>
			</div>
		</div>
	);
};

export default NotificationsPage;
