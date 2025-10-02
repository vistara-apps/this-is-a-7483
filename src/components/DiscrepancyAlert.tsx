import React from 'react';
import { AlertTriangle, Eye, MessageSquare } from 'lucide-react';
import { VendorDelivery, Vendor } from '../types';
import { StatusBadge } from './StatusBadge';

interface DiscrepancyAlertProps {
  delivery: VendorDelivery;
  vendor?: Vendor;
  variant?: 'warning' | 'critical';
}

export function DiscrepancyAlert({ delivery, vendor, variant = 'warning' }: DiscrepancyAlertProps) {
  const isNegativeDiscrepancy = delivery.discrepancyAmount < 0;
  
  return (
    <div className="card p-4 border-warning bg-warning/5">
      <div className="flex items-start space-x-3">
        <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-sm">
              Delivery Discrepancy - {vendor?.name || 'Unknown Vendor'}
            </h3>
            <StatusBadge status={delivery.status === 'disputed' ? 'error' : 'warning'}>
              {delivery.status.replace('_', ' ')}
            </StatusBadge>
          </div>
          
          <div className="space-y-1 text-sm text-textMuted mb-3">
            <p>Invoice: {delivery.invoiceNumber}</p>
            <p>
              Discrepancy: 
              <span className={`ml-1 font-medium ${isNegativeDiscrepancy ? 'text-destructive' : 'text-success'}`}>
                {isNegativeDiscrepancy ? '' : '+'}{delivery.discrepancyAmount.toFixed(2)} USD
              </span>
            </p>
            <p>Delivery Date: {new Date(delivery.deliveryDate).toLocaleDateString()}</p>
          </div>
          
          <div className="flex space-x-2">
            <button className="btn-secondary text-xs py-1 px-3">
              <Eye className="h-3 w-3 mr-1" />
              Review
            </button>
            <button className="btn-primary text-xs py-1 px-3">
              <MessageSquare className="h-3 w-3 mr-1" />
              Dispute
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}