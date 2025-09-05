import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface Notification {
	id: string;
	title: string;
	message: string;
	type: NotificationType;
	isRead: boolean;
	createdAt: Date;
	category?: string;
}

interface NotificationStore {
	notifications: Notification[];
	addNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'isRead'>) => void;
	markAsRead: (id: string) => void;
	markAllAsRead: () => void;
	deleteNotification: (id: string) => void;
	deleteAllNotifications: () => void;
}

export const useNotificationStore = create<NotificationStore>()(
	persist(
		(set) => ({
			notifications: [],

			addNotification: (notification) =>
				set((state) => ({
					notifications: [
						{
							...notification,
							id: Date.now().toString(),
							createdAt: new Date(),
							isRead: false,
						},
						...state.notifications,
					],
				})),

			markAsRead: (id) =>
				set((state) => ({
					notifications: state.notifications.map((notification) =>
						notification.id === id ? { ...notification, isRead: true } : notification
					),
				})),

			markAllAsRead: () =>
				set((state) => ({
					notifications: state.notifications.map((notification) => ({
						...notification,
						isRead: true,
					})),
				})),

			deleteNotification: (id) =>
				set((state) => ({
					notifications: state.notifications.filter((notification) => notification.id !== id),
				})),

			deleteAllNotifications: () =>
				set(() => ({
					notifications: [],
				})),
		}),
		{
			name: 'pennywise-notifications',
		}
	)
);
