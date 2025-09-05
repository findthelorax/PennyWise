# PennyWise - Personal Finance Management App

PennyWise is a comprehensive personal finance management application that helps you track accounts, monitor spending, set budgets, manage assets, and achieve your financial goals.

![PennyWise Dashboard](./src/assets/plain_dashboard.jpg)

## Features

- **Complete Financial Dashboard**: Get a clear overview of your financial health at a glance
- **Account Management**: Track bank accounts, credit cards, loans, and investments
- **Transaction Tracking**: Monitor all your financial transactions in one place
- **Budget Planning**: Create and track budgets by category and time period
- **Bill Management**: Never miss a payment with bill tracking and reminders
- **Asset Tracking**: Monitor your real estate, vehicles, investments, and other assets
- **Loan Management**: Calculate interest, amortization schedules, and payment plans
- **Financial Goals**: Set and track progress toward your financial objectives
- **Smart Notifications**: Get alerts for due bills, budget limits, and financial milestones
- **Dark Mode**: Easy on the eyes for late-night financial planning

## Tech Stack

### Frontend
- React with TypeScript
- React Router for navigation
- Zustand for state management
- React-Toastify for notifications
- CSS with custom theming

### Backend
- Node.js with Express
- PostgreSQL database
- Prisma ORM
- JWT authentication

## Getting Started

### Prerequisites
- Node.js (v14 or newer)
- PostgreSQL
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/pennywise.git
cd pennywise
```

2. Install dependencies for both client and server
```bash
# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

3. Set up your environment variables
```bash
# In the server directory, create a .env file with:
DATABASE_URL="postgresql://username:password@localhost:5432/pennywise"
JWT_SECRET="your-secret-key"
```

4. Set up the database
```bash
cd server
npx prisma migrate dev
```

5. Start the development servers
```bash
# Start the backend server
cd server
npm run dev

# In a new terminal, start the frontend
cd client
npm run dev
```

6. Open your browser to `http://localhost:5173` to see the app

## Project Structure

```
pennywise/
├── client/              # React frontend
│   ├── public/          # Public assets
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── styles/      # CSS styles
│   │   ├── stores/      # State management
│   │   └── services/    # API services
│   └── ...
├── server/              # Node.js backend
│   ├── prisma/          # Database schema and migrations
│   ├── src/
│   │   ├── controllers/ # Request handlers
│   │   ├── routes/      # API routes
│   │   ├── services/    # Business logic
│   │   └── middleware/  # Express middleware
│   └── ...
└── README.md
```

## Planned Features

- **Import/Export**: CSV imports from bank statements
- **Financial Reports**: Generate detailed financial reports and insights
- **Tax Preparation**: Tools to help organize information for tax filing
- **Multi-currency Support**: Track finances across different currencies
- **Mobile App**: Native mobile applications for on-the-go finance tracking

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the CC-ANC License - see the LICENSE file for details.

## Acknowledgments

- Icons provided by [Font Awesome](https://fontawesome.com/) and [React Icons](https://react-icons.github.io/react-icons/)
- UI inspiration from various financial applications and services

---

Built with ❤️ for better financial management.