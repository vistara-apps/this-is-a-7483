import React from 'react';
import { clsx } from 'clsx';
import { AlertTriangle, TrendingDown, Package } from 'lucide-react';
import { Ingredient } from '../types';

interface InventoryCardProps {
  ingredient: Ingredient;
  variant?: 'default' | 'lowStock' | 'criticalStock';
}

export function InventoryCard({ ingredient, variant = 'default' }: InventoryCardProps) {
  const stockPercentage = (ingredient.currentStock / ingredient.parLevel) * 100;
  const isLowStock = ingredient.currentStock <= ingredient.reorderThreshold;
  const isCriticalStock = ingredient.currentStock <= ingredient.reorderThreshold * 0.5;
  
  const actualVariant = isCriticalStock ? 'criticalStock' : isLowStock ? 'lowStock' : variant;

  return (
    <div className={clsx(
      'card p-4 transition-all duration-200 hover:shadow-lg',
      {
        'border-warning bg-warning/5': actualVariant === 'lowStock',
        'border-destructive bg-destructive/5': actualVariant === 'criticalStock',
      }
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Package className="h-5 w-5 text-textMuted" />
          <h3 className="font-medium text-sm">{ingredient.name}</h3>
        </div>
        {actualVariant !== 'default' && (
          <AlertTriangle className={clsx(
            'h-4 w-4',
            actualVariant === 'lowStock' ? 'text-warning' : 'text-destructive'
          )} />
        )}
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-textMuted">Current Stock</span>
          <span className="font-medium">
            {ingredient.currentStock} {ingredient.unitType === 'weight' ? 'kg' : 
             ingredient.unitType === 'volume' ? 'L' : 'units'}
          </span>
        </div>
        
        <div className="w-full bg-surfaceAlt rounded-full h-2">
          <div
            className={clsx(
              'h-2 rounded-full transition-all duration-300',
              {
                'bg-success': stockPercentage > 50,
                'bg-warning': stockPercentage <= 50 && stockPercentage > 25,
                'bg-destructive': stockPercentage <= 25,
              }
            )}
            style={{ width: `${Math.min(stockPercentage, 100)}%` }}
          />
        </div>
        
        <div className="flex justify-between text-xs text-textMuted">
          <span>Par: {ingredient.parLevel}</span>
          <span>Reorder: {ingredient.reorderThreshold}</span>
        </div>
        
        {actualVariant !== 'default' && (
          <div className="flex items-center space-x-1 text-xs text-destructive mt-2">
            <TrendingDown className="h-3 w-3" />
            <span>
              {actualVariant === 'criticalStock' ? 'Critical - Order Now' : 'Low Stock'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}