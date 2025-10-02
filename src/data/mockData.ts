import { Recipe, Ingredient, Order, PrepList, VendorDelivery, Vendor, InventoryTransaction } from '../types';

export const mockIngredients: Ingredient[] = [
  {
    id: '1',
    name: 'Ground Beef (80/20)',
    category: 'protein',
    unitType: 'weight',
    currentStock: 25.5,
    parLevel: 50,
    reorderThreshold: 15,
    costPerUnit: 8.99,
    primaryVendorId: '1',
    lastRestockedAt: '2024-01-15T08:00:00Z'
  },
  {
    id: '2',
    name: 'Burger Buns',
    category: 'dry_goods',
    unitType: 'count',
    currentStock: 48,
    parLevel: 100,
    reorderThreshold: 20,
    costPerUnit: 0.35,
    primaryVendorId: '2',
    lastRestockedAt: '2024-01-14T10:30:00Z'
  },
  {
    id: '3',
    name: 'Iceberg Lettuce',
    category: 'produce',
    unitType: 'weight',
    currentStock: 8.2,
    parLevel: 15,
    reorderThreshold: 5,
    costPerUnit: 2.50,
    primaryVendorId: '3',
    lastRestockedAt: '2024-01-13T09:15:00Z'
  },
  {
    id: '4',
    name: 'Tomatoes',
    category: 'produce',
    unitType: 'weight',
    currentStock: 12.8,
    parLevel: 20,
    reorderThreshold: 8,
    costPerUnit: 3.25,
    primaryVendorId: '3',
    lastRestockedAt: '2024-01-14T11:00:00Z'
  },
  {
    id: '5',
    name: 'Cheddar Cheese',
    category: 'dairy',
    unitType: 'weight',
    currentStock: 5.5,
    parLevel: 10,
    reorderThreshold: 3,
    costPerUnit: 6.75,
    primaryVendorId: '1',
    lastRestockedAt: '2024-01-12T14:20:00Z'
  },
  {
    id: '6',
    name: 'French Fries',
    category: 'dry_goods',
    unitType: 'weight',
    currentStock: 18.5,
    parLevel: 30,
    reorderThreshold: 10,
    costPerUnit: 2.80,
    primaryVendorId: '2',
    lastRestockedAt: '2024-01-15T07:45:00Z'
  }
];

export const mockRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Classic Cheeseburger',
    category: 'entree',
    yieldServings: 1,
    prepTimeMinutes: 8,
    shelfLifeHours: 2,
    costPerServing: 4.85,
    ingredients: [
      { ingredientId: '1', quantity: 0.15, unit: 'kg' },
      { ingredientId: '2', quantity: 1, unit: 'each' },
      { ingredientId: '3', quantity: 0.03, unit: 'kg' },
      { ingredientId: '4', quantity: 0.04, unit: 'kg' },
      { ingredientId: '5', quantity: 0.03, unit: 'kg' }
    ]
  },
  {
    id: '2',
    name: 'Burger & Fries Combo',
    category: 'combo',
    yieldServings: 1,
    prepTimeMinutes: 10,
    shelfLifeHours: 1,
    costPerServing: 6.25,
    ingredients: [
      { ingredientId: '1', quantity: 0.15, unit: 'kg' },
      { ingredientId: '2', quantity: 1, unit: 'each' },
      { ingredientId: '3', quantity: 0.03, unit: 'kg' },
      { ingredientId: '4', quantity: 0.04, unit: 'kg' },
      { ingredientId: '5', quantity: 0.03, unit: 'kg' },
      { ingredientId: '6', quantity: 0.15, unit: 'kg' }
    ]
  }
];

export const mockVendors: Vendor[] = [
  {
    id: '1',
    name: 'Sysco Foods',
    contactEmail: 'orders@sysco.com',
    contactPhone: '555-0123',
    leadTimeDays: 2,
    reliabilityScore: 92,
    avgDiscrepancyRate: 3.2
  },
  {
    id: '2',
    name: 'Restaurant Depot',
    contactEmail: 'wholesale@restaurantdepot.com',
    contactPhone: '555-0456',
    leadTimeDays: 1,
    reliabilityScore: 88,
    avgDiscrepancyRate: 5.1
  },
  {
    id: '3',
    name: 'Fresh Valley Produce',
    contactEmail: 'orders@freshvalley.com',
    contactPhone: '555-0789',
    leadTimeDays: 1,
    reliabilityScore: 95,
    avgDiscrepancyRate: 2.8
  }
];

export const mockOrders: Order[] = [
  {
    id: '1',
    externalPosId: 'POS_001',
    orderType: 'dine_in',
    status: 'completed',
    orderTimestamp: '2024-01-16T12:15:00Z',
    items: [
      { recipeId: '1', quantity: 2 },
      { recipeId: '2', quantity: 1 }
    ],
    total: 16.95
  },
  {
    id: '2',
    externalPosId: 'POS_002',
    orderType: 'takeout',
    status: 'preparing',
    orderTimestamp: '2024-01-16T12:45:00Z',
    items: [
      { recipeId: '1', quantity: 1 }
    ],
    total: 8.50
  },
  {
    id: '3',
    externalPosId: 'POS_003',
    orderType: 'delivery',
    status: 'pending',
    orderTimestamp: '2024-01-16T13:20:00Z',
    items: [
      { recipeId: '2', quantity: 3 }
    ],
    total: 25.50
  }
];

export const mockPrepList: PrepList = {
  id: '1',
  targetDate: '2024-01-17',
  generatedAt: '2024-01-16T18:00:00Z',
  tasks: [
    {
      id: '1',
      recipeId: '1',
      prepQuantity: 20,
      priorityRank: 1,
      estimatedTime: 35,
      notes: 'Form patties, season, and refrigerate',
      completed: false
    },
    {
      id: '2',
      recipeId: '2',
      prepQuantity: 15,
      priorityRank: 2,
      estimatedTime: 25,
      notes: 'Cut fries to spec, blanch and freeze',
      completed: true
    }
  ],
  status: 'in_progress'
};

export const mockVendorDeliveries: VendorDelivery[] = [
  {
    id: '1',
    vendorId: '1',
    invoiceNumber: 'SYS-2024-001',
    invoiceTotal: 485.50,
    deliveryDate: '2024-01-16',
    discrepancyFlag: true,
    discrepancyAmount: -12.50,
    status: 'pending_review'
  },
  {
    id: '2',
    vendorId: '3',
    invoiceNumber: 'FV-789',
    invoiceTotal: 125.80,
    deliveryDate: '2024-01-15',
    discrepancyFlag: false,
    discrepancyAmount: 0,
    status: 'approved'
  }
];

export const mockInventoryTransactions: InventoryTransaction[] = [
  {
    id: '1',
    ingredientId: '1',
    transactionType: 'deduction',
    quantityChange: -0.45,
    reason: 'Order #1 - 3x Cheeseburgers',
    timestamp: '2024-01-16T12:15:00Z'
  },
  {
    id: '2',
    ingredientId: '2',
    transactionType: 'deduction',
    quantityChange: -3,
    reason: 'Order #1 - 3x Burger buns',
    timestamp: '2024-01-16T12:15:00Z'
  },
  {
    id: '3',
    ingredientId: '1',
    transactionType: 'restock',
    quantityChange: 25,
    reason: 'Sysco delivery SYS-2024-001',
    timestamp: '2024-01-16T08:30:00Z'
  }
];