import { useState, useEffect } from 'react';

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  minimumStock: number;
  unitPrice: number;
  supplier: string;
  lastRestocked: string;
  unit: string;
  description?: string;
}

export const useInventory = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = () => {
    try {
      const savedItems = localStorage.getItem('hotel_inventory');
      if (savedItems) {
        setItems(JSON.parse(savedItems));
      } else {
        // Default inventory items
        const defaultItems: InventoryItem[] = [
          {
            id: '1',
            name: 'Arborio Rice',
            category: 'Grains',
            currentStock: 25,
            minimumStock: 10,
            unitPrice: 45.00,
            supplier: 'Local Supplier',
            lastRestocked: new Date().toISOString(),
            unit: 'kg',
            description: 'Premium arborio rice for risotto'
          },
          {
            id: '2',
            name: 'Fresh Prawns',
            category: 'Seafood',
            currentStock: 8,
            minimumStock: 15,
            unitPrice: 120.00,
            supplier: 'Ocean Fresh Ltd',
            lastRestocked: new Date(Date.now() - 86400000).toISOString(),
            unit: 'kg',
            description: 'Fresh jumbo prawns'
          },
          {
            id: '3',
            name: 'Dark Chocolate',
            category: 'Baking',
            currentStock: 12,
            minimumStock: 5,
            unitPrice: 35.00,
            supplier: 'Gourmet Supplies',
            lastRestocked: new Date(Date.now() - 172800000).toISOString(),
            unit: 'kg',
            description: '70% cocoa dark chocolate'
          }
        ];
        setItems(defaultItems);
        localStorage.setItem('hotel_inventory', JSON.stringify(defaultItems));
      }
    } catch (error) {
      console.error('Error loading inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const addItem = (item: InventoryItem) => {
    const newItems = [...items, item];
    setItems(newItems);
    localStorage.setItem('hotel_inventory', JSON.stringify(newItems));
    window.dispatchEvent(new CustomEvent('inventoryUpdated', { detail: newItems }));
  };

  const updateItem = (id: string, updatedItem: InventoryItem) => {
    const newItems = items.map(item => 
      item.id === id ? updatedItem : item
    );
    setItems(newItems);
    localStorage.setItem('hotel_inventory', JSON.stringify(newItems));
    window.dispatchEvent(new CustomEvent('inventoryUpdated', { detail: newItems }));
  };

  const deleteItem = (id: string) => {
    const newItems = items.filter(item => item.id !== id);
    setItems(newItems);
    localStorage.setItem('hotel_inventory', JSON.stringify(newItems));
    window.dispatchEvent(new CustomEvent('inventoryUpdated', { detail: newItems }));
  };

  const updateStock = (id: string, newStock: number, isRestock = false) => {
    const newItems = items.map(item => 
      item.id === id 
        ? { 
            ...item, 
            currentStock: newStock,
            ...(isRestock && { lastRestocked: new Date().toISOString() })
          }
        : item
    );
    setItems(newItems);
    localStorage.setItem('hotel_inventory', JSON.stringify(newItems));
    window.dispatchEvent(new CustomEvent('inventoryUpdated', { detail: newItems }));
  };

  const getLowStockItems = () => {
    return items.filter(item => item.currentStock <= item.minimumStock);
  };

  const getItemsByCategory = (category: string) => {
    return items.filter(item => item.category === category);
  };

  const getCategories = () => {
    return [...new Set(items.map(item => item.category))];
  };

  const getTotalValue = () => {
    return items.reduce((total, item) => total + (item.currentStock * item.unitPrice), 0);
  };

  const searchItems = (query: string) => {
    return items.filter(item => 
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase()) ||
      item.supplier.toLowerCase().includes(query.toLowerCase())
    );
  };

  return {
    items,
    loading,
    addItem,
    updateItem,
    deleteItem,
    updateStock,
    getLowStockItems,
    getItemsByCategory,
    getCategories,
    getTotalValue,
    searchItems,
    refreshItems: loadItems
  };
};