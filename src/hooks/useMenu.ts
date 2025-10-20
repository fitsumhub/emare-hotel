import { useState, useEffect } from 'react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  cost?: number;
  image: string;
  category: string;
  rating: number;
  isPopular?: boolean;
}

export const useMenu = () => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadItems();
    
    // Listen for menu updates
    const handleMenuUpdate = (event: CustomEvent<MenuItem[]>) => {
      setItems(event.detail);
    };

    window.addEventListener('menuUpdated', handleMenuUpdate as EventListener);

    return () => {
      window.removeEventListener('menuUpdated', handleMenuUpdate as EventListener);
    };
  }, []);

  const loadItems = () => {
    try {
      const savedItems = localStorage.getItem('menuItems');
      if (savedItems) {
        const parsedItems = JSON.parse(savedItems);
        setItems(parsedItems);
      } else {
        // Default menu items
        const defaultItems: MenuItem[] = [
          {
            id: '1',
            name: 'Truffle Risotto',
            description: 'Creamy arborio rice with black truffle, parmesan, and wild mushrooms',
            price: 28.50,
            cost: 15.00,
            image: '/src/assets/sample-dish-1.jpg',
            category: 'Main Course',
            rating: 4.9,
            isPopular: true
          },
          {
            id: '2',
            name: 'Seafood Linguine',
            description: 'Fresh pasta with prawns, scallops, and mussels in white wine sauce',
            price: 32.00,
            cost: 18.00,
            image: '/src/assets/sample-dish-2.jpg',
            category: 'Main Course',
            rating: 4.8
          },
          {
            id: '3',
            name: 'Chocolate Soufflé',
            description: 'Warm chocolate soufflé with vanilla ice cream and berry compote',
            price: 16.00,
            cost: 8.00,
            image: '/src/assets/sample-dish-3.jpg',
            category: 'Dessert',
            rating: 4.9,
            isPopular: true
          }
        ];
        setItems(defaultItems);
        localStorage.setItem('menuItems', JSON.stringify(defaultItems));
      }
    } catch (error) {
      console.error('Error loading menu items:', error);
    } finally {
      setLoading(false);
    }
  };

  const addItem = (item: MenuItem) => {
    const newItems = [...items, item];
    setItems(newItems);
    localStorage.setItem('menuItems', JSON.stringify(newItems));
    window.dispatchEvent(new CustomEvent('menuUpdated', { detail: newItems }));
  };

  const updateItem = (id: string, updatedItem: MenuItem) => {
    const newItems = items.map(item => 
      item.id === id ? updatedItem : item
    );
    setItems(newItems);
    localStorage.setItem('menuItems', JSON.stringify(newItems));
    window.dispatchEvent(new CustomEvent('menuUpdated', { detail: newItems }));
  };

  const deleteItem = (id: string) => {
    const newItems = items.filter(item => item.id !== id);
    setItems(newItems);
    localStorage.setItem('menuItems', JSON.stringify(newItems));
    window.dispatchEvent(new CustomEvent('menuUpdated', { detail: newItems }));
  };

  const getItemsByCategory = (category: string) => {
    return category === 'All' ? items : items.filter(item => item.category === category);
  };

  const getCategories = () => {
    return ['All', ...new Set(items.map(item => item.category))];
  };

  return {
    items,
    loading,
    addItem,
    updateItem,
    deleteItem,
    getItemsByCategory,
    getCategories,
    refreshItems: loadItems
  };
};