import { useNotificationStore } from '../stores/notificationStore';
import type { NotificationType } from '../stores/notificationStore';

export const notifyUser = (title: string, message: string, type: NotificationType = 'info', category?: string) => {
	const { addNotification } = useNotificationStore.getState();
	addNotification({ title, message, type, category });
};

export const notifyTransaction = (amount: number, account: string) => {
	const isExpense = amount < 0;
	notifyUser(
		isExpense ? 'Expense Recorded' : 'Income Recorded',
		`${isExpense ? '-' : '+'}$${Math.abs(amount).toFixed(2)} ${isExpense ? 'from' : 'to'} ${account}`,
		isExpense ? 'warning' : 'success',
		'transaction'
	);
};

export const notifyBillDue = (billName: string, amount: number, dueDate: Date) => {
	notifyUser(
		'Upcoming Bill',
		`${billName}: $${amount.toFixed(2)} due on ${dueDate.toLocaleDateString()}`,
		'info',
		'bill'
	);
};

export const notifyBudgetLimit = (category: string, percentage: number) => {
	notifyUser(
		'Budget Alert',
		`You've used ${percentage}% of your ${category} budget this month`,
		percentage > 90 ? 'error' : 'warning',
		'budget'
	);
};
