/**
 * Mock transaction data — realistic multi-category finance data
 * spread across 6 months for meaningful chart/insight computation.
 */

// Generate realistic transactions for the past 6 months
const generateTransactions = () => {
  const categories = {
    income: ['Salary', 'Freelance', 'Investment', 'Bonus', 'Rental Income'],
    expense: ['Food & Dining', 'Rent', 'Transport', 'Shopping', 'Healthcare', 'Entertainment', 'Utilities', 'Education'],
  };

  const transactions = [
    // April 2025 (current month)
    { id: '1', date: '2026-04-01', description: 'Monthly Salary', amount: 5500, type: 'income', category: 'Salary' },
    { id: '2', date: '2026-04-03', description: 'Grocery Store', amount: 145.50, type: 'expense', category: 'Food & Dining' },
    { id: '3', date: '2026-04-04', description: 'Metro Monthly Pass', amount: 89, type: 'expense', category: 'Transport' },
    { id: '4', date: '2026-04-05', description: 'Apartment Rent', amount: 1200, type: 'expense', category: 'Rent' },
    { id: '5', date: '2026-04-06', description: 'Netflix Subscription', amount: 15.99, type: 'expense', category: 'Entertainment' },
    { id: '6', date: '2026-04-07', description: 'Freelance Project — Logo Design', amount: 650, type: 'income', category: 'Freelance' },
    { id: '7', date: '2026-04-09', description: 'Restaurant Dinner', amount: 78.40, type: 'expense', category: 'Food & Dining' },
    { id: '8', date: '2026-04-10', description: 'Online Shopping — Clothes', amount: 220, type: 'expense', category: 'Shopping' },
    { id: '9', date: '2026-04-12', description: 'Electricity Bill', amount: 65, type: 'expense', category: 'Utilities' },
    { id: '10', date: '2026-04-15', description: 'Doctor Appointment', amount: 120, type: 'expense', category: 'Healthcare' },

    // March 2026
    { id: '11', date: '2026-03-01', description: 'Monthly Salary', amount: 5500, type: 'income', category: 'Salary' },
    { id: '12', date: '2026-03-02', description: 'Grocery Shopping', amount: 132.20, type: 'expense', category: 'Food & Dining' },
    { id: '13', date: '2026-03-03', description: 'Apartment Rent', amount: 1200, type: 'expense', category: 'Rent' },
    { id: '14', date: '2026-03-06', description: 'Uber Rides', amount: 56, type: 'expense', category: 'Transport' },
    { id: '15', date: '2026-03-08', description: 'Freelance — Web Dev', amount: 1200, type: 'income', category: 'Freelance' },
    { id: '16', date: '2026-03-10', description: 'Spotify Premium', amount: 9.99, type: 'expense', category: 'Entertainment' },
    { id: '17', date: '2026-03-12', description: 'Coffee Shops', amount: 42.50, type: 'expense', category: 'Food & Dining' },
    { id: '18', date: '2026-03-15', description: 'Amazon Shopping', amount: 310, type: 'expense', category: 'Shopping' },
    { id: '19', date: '2026-03-18', description: 'Internet Bill', amount: 49.99, type: 'expense', category: 'Utilities' },
    { id: '20', date: '2026-03-20', description: 'Investment Return', amount: 340, type: 'income', category: 'Investment' },
    { id: '21', date: '2026-03-22', description: 'Online Course', amount: 89, type: 'expense', category: 'Education' },
    { id: '22', date: '2026-03-25', description: 'Weekend Brunch', amount: 65.80, type: 'expense', category: 'Food & Dining' },
    { id: '23', date: '2026-03-28', description: 'Pharmacy', amount: 38.50, type: 'expense', category: 'Healthcare' },

    // February 2026
    { id: '24', date: '2026-02-01', description: 'Monthly Salary', amount: 5500, type: 'income', category: 'Salary' },
    { id: '25', date: '2026-02-02', description: 'Grocery Store', amount: 118.90, type: 'expense', category: 'Food & Dining' },
    { id: '26', date: '2026-02-03', description: 'Apartment Rent', amount: 1200, type: 'expense', category: 'Rent' },
    { id: '27', date: '2026-02-05', description: 'Valentines Day Dinner', amount: 165, type: 'expense', category: 'Food & Dining' },
    { id: '28', date: '2026-02-07', description: 'Annual Bonus', amount: 2000, type: 'income', category: 'Bonus' },
    { id: '29', date: '2026-02-09', description: 'Gym Membership', amount: 49, type: 'expense', category: 'Healthcare' },
    { id: '30', date: '2026-02-11', description: 'Movie Tickets', amount: 28, type: 'expense', category: 'Entertainment' },
    { id: '31', date: '2026-02-14', description: 'Gift Shopping', amount: 185, type: 'expense', category: 'Shopping' },
    { id: '32', date: '2026-02-17', description: 'Bus Pass', amount: 45, type: 'expense', category: 'Transport' },
    { id: '33', date: '2026-02-20', description: 'Freelance — UI Design', amount: 800, type: 'income', category: 'Freelance' },
    { id: '34', date: '2026-02-22', description: 'Electricity Bill', amount: 70, type: 'expense', category: 'Utilities' },
    { id: '35', date: '2026-02-25', description: 'Books & Learning', amount: 65, type: 'expense', category: 'Education' },

    // January 2026
    { id: '36', date: '2026-01-01', description: 'Monthly Salary', amount: 5200, type: 'income', category: 'Salary' },
    { id: '37', date: '2026-01-02', description: 'Apartment Rent', amount: 1200, type: 'expense', category: 'Rent' },
    { id: '38', date: '2026-01-03', description: 'New Year Groceries', amount: 195.50, type: 'expense', category: 'Food & Dining' },
    { id: '39', date: '2026-01-05', description: 'New Year Celebration', amount: 220, type: 'expense', category: 'Entertainment' },
    { id: '40', date: '2026-01-08', description: 'Uber & Lyft', amount: 78, type: 'expense', category: 'Transport' },
    { id: '41', date: '2026-01-10', description: 'Freelance — App Dev', amount: 1500, type: 'income', category: 'Freelance' },
    { id: '42', date: '2026-01-14', description: 'Winter Clothes', amount: 340, type: 'expense', category: 'Shopping' },
    { id: '43', date: '2026-01-18', description: 'Internet + Phone', amount: 85, type: 'expense', category: 'Utilities' },
    { id: '44', date: '2026-01-22', description: 'Health Insurance', amount: 180, type: 'expense', category: 'Healthcare' },
    { id: '45', date: '2026-01-25', description: 'Investment Dividend', amount: 290, type: 'income', category: 'Investment' },
    { id: '46', date: '2026-01-28', description: 'Coffee & Snacks', amount: 35, type: 'expense', category: 'Food & Dining' },

    // December 2025
    { id: '47', date: '2025-12-01', description: 'Monthly Salary', amount: 5200, type: 'income', category: 'Salary' },
    { id: '48', date: '2025-12-02', description: 'Apartment Rent', amount: 1200, type: 'expense', category: 'Rent' },
    { id: '49', date: '2025-12-05', description: 'Holiday Shopping', amount: 580, type: 'expense', category: 'Shopping' },
    { id: '50', date: '2025-12-08', description: 'Grocery Shopping', amount: 142, type: 'expense', category: 'Food & Dining' },
    { id: '51', date: '2025-12-10', description: 'Freelance Year-End Bonus', amount: 750, type: 'income', category: 'Freelance' },
    { id: '52', date: '2025-12-15', description: 'Restaurant Dinners', amount: 145, type: 'expense', category: 'Food & Dining' },
    { id: '53', date: '2025-12-18', description: 'Taxi & Rideshare', amount: 94, type: 'expense', category: 'Transport' },
    { id: '54', date: '2025-12-20', description: 'Christmas Gifts', amount: 420, type: 'expense', category: 'Shopping' },
    { id: '55', date: '2025-12-22', description: 'Concert Tickets', amount: 110, type: 'expense', category: 'Entertainment' },
    { id: '56', date: '2025-12-25', description: 'Investment Return', amount: 420, type: 'income', category: 'Investment' },
    { id: '57', date: '2025-12-28', description: 'Electricity & Gas', amount: 95, type: 'expense', category: 'Utilities' },
    { id: '58', date: '2025-12-30', description: 'NYE Dinner Reservation', amount: 185, type: 'expense', category: 'Food & Dining' },

    // November 2025
    { id: '59', date: '2025-11-01', description: 'Monthly Salary', amount: 5200, type: 'income', category: 'Salary' },
    { id: '60', date: '2025-11-02', description: 'Apartment Rent', amount: 1200, type: 'expense', category: 'Rent' },
    { id: '61', date: '2025-11-05', description: 'Thanksgiving Groceries', amount: 168, type: 'expense', category: 'Food & Dining' },
    { id: '62', date: '2025-11-10', description: 'Freelance Project', amount: 900, type: 'income', category: 'Freelance' },
    { id: '63', date: '2025-11-15', description: 'Black Friday Shopping', amount: 490, type: 'expense', category: 'Shopping' },
    { id: '64', date: '2025-11-18', description: 'Metro Card', amount: 89, type: 'expense', category: 'Transport' },
    { id: '65', date: '2025-11-22', description: 'Health Checkup', amount: 95, type: 'expense', category: 'Healthcare' },
    { id: '66', date: '2025-11-25', description: 'Streaming Services', amount: 35, type: 'expense', category: 'Entertainment' },
    { id: '67', date: '2025-11-28', description: 'Rental Income', amount: 600, type: 'income', category: 'Rental Income' },
  ];

  return transactions;
};

export const mockTransactions = generateTransactions();

// Category color mapping
export const categoryColors = {
  'Salary': '#3b82f6',
  'Freelance': '#8b5cf6',
  'Investment': '#06b6d4',
  'Bonus': '#f59e0b',
  'Rental Income': '#10b981',
  'Food & Dining': '#f97316',
  'Rent': '#ef4444',
  'Transport': '#6366f1',
  'Shopping': '#ec4899',
  'Healthcare': '#14b8a6',
  'Entertainment': '#a855f7',
  'Utilities': '#64748b',
  'Education': '#22c55e',
};

// All available categories
export const incomeCategories = ['Salary', 'Freelance', 'Investment', 'Bonus', 'Rental Income'];
export const expenseCategories = ['Food & Dining', 'Rent', 'Transport', 'Shopping', 'Healthcare', 'Entertainment', 'Utilities', 'Education'];
export const allCategories = [...incomeCategories, ...expenseCategories];
