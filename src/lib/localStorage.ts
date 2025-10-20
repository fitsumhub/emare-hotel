// Local Storage utilities for hotel management
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  isPopular?: boolean;
  cost?: number; // Cost price for expense tracking
}

export interface ExpenseRecord {
  id: string;
  date: string;
  category: 'ingredients' | 'utilities' | 'staff' | 'maintenance' | 'supplies' | 'other';
  description: string;
  amount: number;
  menuItemId?: string; // Link to menu item if applicable
}

export interface SalesRecord {
  id: string;
  date: string;
  menuItemId: string;
  quantity: number;
  totalRevenue: number;
  profit: number;
}

export interface AnalyticsData {
  totalRevenue: number;
  totalExpenses: number;
  profit: number;
  topSellingItems: Array<{itemId: string; quantity: number; revenue: number}>;
  expensesByCategory: Record<string, number>;
  period: string;
}

const STORAGE_KEYS = {
  MENU_ITEMS: 'hotel_menu_items',
  EXPENSES: 'hotel_expenses',
  SALES: 'hotel_sales',
  ANALYTICS: 'hotel_analytics'
};

// Menu Items Management
export const getMenuItems = (): MenuItem[] => {
  const items = localStorage.getItem(STORAGE_KEYS.MENU_ITEMS);
  return items ? JSON.parse(items) : [];
};

export const saveMenuItems = (items: MenuItem[]): void => {
  localStorage.setItem(STORAGE_KEYS.MENU_ITEMS, JSON.stringify(items));
};

export const addMenuItem = (item: MenuItem): void => {
  const items = getMenuItems();
  items.push(item);
  saveMenuItems(items);
};

export const updateMenuItem = (id: string, updates: Partial<MenuItem>): void => {
  const items = getMenuItems();
  const index = items.findIndex(item => item.id === id);
  if (index !== -1) {
    items[index] = { ...items[index], ...updates };
    saveMenuItems(items);
  }
};

export const deleteMenuItem = (id: string): void => {
  const items = getMenuItems();
  const filtered = items.filter(item => item.id !== id);
  saveMenuItems(filtered);
};

// Expenses Management
export const getExpenses = (): ExpenseRecord[] => {
  const expenses = localStorage.getItem(STORAGE_KEYS.EXPENSES);
  return expenses ? JSON.parse(expenses) : [];
};

export const saveExpenses = (expenses: ExpenseRecord[]): void => {
  localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
};

export const addExpense = (expense: ExpenseRecord): void => {
  const expenses = getExpenses();
  expenses.push(expense);
  saveExpenses(expenses);
};

// Sales Management
export const getSales = (): SalesRecord[] => {
  const sales = localStorage.getItem(STORAGE_KEYS.SALES);
  return sales ? JSON.parse(sales) : [];
};

export const saveSales = (sales: SalesRecord[]): void => {
  localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(sales));
};

export const addSale = (sale: SalesRecord): void => {
  const sales = getSales();
  sales.push(sale);
  saveSales(sales);
};

// Analytics
export const calculateAnalytics = (period: 'today' | 'week' | 'month' = 'month'): AnalyticsData => {
  const sales = getSales();
  const expenses = getExpenses();
  const menuItems = getMenuItems();
  
  const now = new Date();
  const startDate = new Date();
  
  switch (period) {
    case 'today':
      startDate.setHours(0, 0, 0, 0);
      break;
    case 'week':
      startDate.setDate(now.getDate() - 7);
      break;
    case 'month':
      startDate.setDate(now.getDate() - 30);
      break;
  }
  
  const filteredSales = sales.filter(sale => new Date(sale.date) >= startDate);
  const filteredExpenses = expenses.filter(expense => new Date(expense.date) >= startDate);
  
  const totalRevenue = filteredSales.reduce((sum, sale) => sum + sale.totalRevenue, 0);
  const totalExpenses = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const profit = totalRevenue - totalExpenses;
  
  // Top selling items
  const itemSales = filteredSales.reduce((acc, sale) => {
    if (!acc[sale.menuItemId]) {
      acc[sale.menuItemId] = { quantity: 0, revenue: 0 };
    }
    acc[sale.menuItemId].quantity += sale.quantity;
    acc[sale.menuItemId].revenue += sale.totalRevenue;
    return acc;
  }, {} as Record<string, {quantity: number; revenue: number}>);
  
  const topSellingItems = Object.entries(itemSales)
    .map(([itemId, data]) => ({ itemId, ...data }))
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);
  
  // Expenses by category
  const expensesByCategory = filteredExpenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);
  
  return {
    totalRevenue,
    totalExpenses,
    profit,
    topSellingItems,
    expensesByCategory,
    period
  };
};

// Initialize with sample data if empty
export const initializeSampleData = (): void => {
  if (getMenuItems().length === 0) {
    const sampleItems: MenuItem[] = [
      {
        id: '1',
        name: 'ዶሮ ወጥ (Doro Wat)',
        description: 'Traditional Ethiopian spicy chicken stew with berbere spices served with injera',
        price: 450.00,
        cost: 180.00,
        image: '/src/assets/injera-doro-wat.jpg',
        category: 'Ethiopian Traditional',
        rating: 4.9,
        isPopular: true
      },
      {
        id: '2',
        name: 'ክትፎ (Kitfo)',
        description: 'Ethiopian beef tartare seasoned with mitmita and served with ayib cheese',
        price: 380.00,
        cost: 150.00,
        image: '/src/assets/kitfo.jpg',
        category: 'Ethiopian Traditional',
        rating: 4.8,
        isPopular: true
      },
      {
        id: '3',
        name: 'ትብስ (Tibs)',
        description: 'Grilled beef or lamb with vegetables, onions, and Ethiopian spices',
        price: 420.00,
        cost: 170.00,
        image: '/src/assets/tibs.jpg',
        category: 'Ethiopian Traditional',
        rating: 4.7
      },
      {
        id: '4',
        name: 'Pizza Margherita',
        description: 'Classic Italian pizza with fresh mozzarella, tomatoes, and basil',
        price: 280.00,
        cost: 90.00,
        image: '/src/assets/pizza-margherita.jpg',
        category: 'World Favorites',
        rating: 4.8,
        isPopular: true
      },
      {
        id: '5',
        name: 'Sushi Platter',
        description: 'Fresh assorted sushi and sashimi with wasabi and pickled ginger',
        price: 650.00,
        cost: 250.00,
        image: '/src/assets/sushi-platter.jpg',
        category: 'World Favorites',
        rating: 4.9
      },
      {
        id: '6',
        name: 'French Croissant',
        description: 'Buttery, flaky pastry served with jam and butter',
        price: 120.00,
        cost: 40.00,
        image: '/src/assets/croissant.jpg',
        category: 'Breakfast',
        rating: 4.6
      },
      {
        id: '7',
        name: 'የኢትዮጵያ ቡና (Ethiopian Coffee)',
        description: 'Traditional Ethiopian coffee ceremony with freshly roasted beans',
        price: 80.00,
        cost: 25.00,
        image: '/src/assets/ethiopian-coffee.jpg',
        category: 'Beverages',
        rating: 4.9,
        isPopular: true
      }
    ];
    saveMenuItems(sampleItems);
  }
  
  // Add sample expenses and sales for demonstration
  if (getExpenses().length === 0) {
    const sampleExpenses: ExpenseRecord[] = [
      {
        id: '1',
        date: new Date().toISOString(),
        category: 'ingredients',
        description: 'Fresh seafood delivery',
        amount: 450.00,
        menuItemId: '2'
      },
      {
        id: '2',
        date: new Date(Date.now() - 86400000).toISOString(),
        category: 'utilities',
        description: 'Electricity bill',
        amount: 320.00
      }
    ];
    saveExpenses(sampleExpenses);
  }
  
  if (getSales().length === 0) {
    const sampleSales: SalesRecord[] = [
      {
        id: '1',
        date: new Date().toISOString(),
        menuItemId: '1',
        quantity: 3,
        totalRevenue: 85.50,
        profit: 49.50
      },
      {
        id: '2',
        date: new Date().toISOString(),
        menuItemId: '2',
        quantity: 2,
        totalRevenue: 64.00,
        profit: 34.00
      }
    ];
    saveSales(sampleSales);
  }
};