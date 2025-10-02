export interface Recipe {
  id: string;
  name: string;
  category: string;
  yieldServings: number;
  prepTimeMinutes: number;
  shelfLifeHours: number;
  costPerServing: number;
  ingredients: RecipeIngredient[];
}

export interface RecipeIngredient {
  ingredientId: string;
  quantity: number;
  unit: string;
  ingredient?: Ingredient;
}

export interface Ingredient {
  id: string;
  name: string;
  category: 'protein' | 'produce' | 'dairy' | 'dry_goods' | 'spices';
  unitType: 'weight' | 'volume' | 'count';
  currentStock: number;
  parLevel: number;
  reorderThreshold: number;
  costPerUnit: number;
  primaryVendorId: string;
  lastRestockedAt: string;
}

export interface Order {
  id: string;
  externalPosId: string;
  orderType: 'dine_in' | 'takeout' | 'delivery' | 'catering';
  status: 'pending' | 'preparing' | 'completed' | 'cancelled';
  orderTimestamp: string;
  items: OrderItem[];
  total: number;
}

export interface OrderItem {
  recipeId: string;
  quantity: number;
  recipe?: Recipe;
}

export interface PrepListTask {
  id: string;
  recipeId: string;
  prepQuantity: number;
  priorityRank: number;
  estimatedTime: number;
  notes: string;
  completed: boolean;
  recipe?: Recipe;
}

export interface PrepList {
  id: string;
  targetDate: string;
  generatedAt: string;
  tasks: PrepListTask[];
  status: 'draft' | 'in_progress' | 'completed';
}

export interface VendorDelivery {
  id: string;
  vendorId: string;
  invoiceNumber: string;
  invoiceTotal: number;
  deliveryDate: string;
  discrepancyFlag: boolean;
  discrepancyAmount: number;
  status: 'pending_review' | 'approved' | 'disputed';
  vendor?: Vendor;
}

export interface Vendor {
  id: string;
  name: string;
  contactEmail: string;
  contactPhone: string;
  leadTimeDays: number;
  reliabilityScore: number;
  avgDiscrepancyRate: number;
}

export interface InventoryTransaction {
  id: string;
  ingredientId: string;
  transactionType: 'deduction' | 'restock' | 'waste' | 'adjustment';
  quantityChange: number;
  reason: string;
  timestamp: string;
  ingredient?: Ingredient;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: string;
  suggestions?: string[];
}