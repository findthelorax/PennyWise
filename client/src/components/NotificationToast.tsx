import { useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNotificationStore } from '../stores/notificationStore';

const NotificationToast = () => {
	const { notifications, markAsRead } = useNotificationStore();

	useEffect(() => {
		const unreadNotifications = notifications.filter((notification) => !notification.isRead);

		unreadNotifications.forEach((notification) => {
			toast[notification.type](
				<div onClick={() => markAsRead(notification.id)}>
					<strong>{notification.title}</strong>
					<p>{notification.message}</p>
				</div>,
				{
					toastId: notification.id,
					autoClose: 5000,
					onClose: () => markAsRead(notification.id),
				}
			);
		});
	}, [notifications, markAsRead]);

	return (
		<ToastContainer
			position="top-right"
			autoClose={5000}
			hideProgressBar={false}
			newestOnTop
			closeOnClick
			rtl={false}
			pauseOnFocusLoss
			draggable
			pauseOnHover
		/>
	);
};

export default NotificationToast;
