import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  DollarSign,
  Package,
  Clock,
  Users
} from 'lucide-react';
import { InventoryCard } from './InventoryCard';
import { PrepListItem } from './PrepListItem';
import { DiscrepancyAlert } from './DiscrepancyAlert';
import { ChatInterface } from './ChatInterface';
import { 
  mockIngredients, 
  mockPrepList, 
  mockVendorDeliveries, 
  mockVendors, 
  mockOrders,
  mockInventoryTransactions 
} from '../data/mockData';

const metrics = [
  {
    title: 'Today\'s Revenue',
    value: '$2,485',
    change: '+12.5%',
    trend: 'up' as const,
    icon: DollarSign,
  },
  {
    title: 'Orders Processed',
    value: '156',
    change: '+8.2%',
    trend: 'up' as const,
    icon: Package,
  },
  {
    title: 'Avg Prep Time',
    value: '12.5 min',
    change: '-3.1%',
    trend: 'down' as const,
    icon: Clock,
  },
  {
    title: 'Staff Efficiency',
    value: '94%',
    change: '+2.4%',
    trend: 'up' as const,
    icon: Users,
  },
];

export function Dashboard() {
  const [chatOpen, setChatOpen] = useState(false);
  const [prepTasks, setPrepTasks] = useState(mockPrepList.tasks);

  const lowStockItems = mockIngredients.filter(item => 
    item.currentStock <= item.reorderThreshold
  );

  const pendingDeliveries = mockVendorDeliveries.filter(delivery => 
    delivery.discrepancyFlag && delivery.status === 'pending_review'
  );

  const recentOrders = mockOrders.slice(0, 5);

  const handlePrepTaskToggle = (taskId: string) => {
    setPrepTasks(tasks => 
      tasks.map(task => 
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-textMuted">{metric.title}</p>
                  <p className="text-2xl font-semibold mt-1">{metric.value}</p>
                </div>
                <div className={`p-3 rounded-full ${
                  metric.trend === 'up' ? 'bg-success/10' : 'bg-destructive/10'
                }`}>
                  <Icon className={`h-6 w-6 ${
                    metric.trend === 'up' ? 'text-success' : 'text-destructive'
                  }`} />
                </div>
              </div>
              <div className="flex items-center mt-4 text-sm">
                {metric.trend === 'up' ? (
                  <TrendingUp className="h-4 w-4 text-success mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-destructive mr-1" />
                )}
                <span className={metric.trend === 'up' ? 'text-success' : 'text-destructive'}>
                  {metric.change}
                </span>
                <span className="text-textMuted ml-1">vs last week</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alerts Section */}
      {(lowStockItems.length > 0 || pendingDeliveries.length > 0) && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Alerts & Notifications</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {pendingDeliveries.map((delivery) => (
              <DiscrepancyAlert
                key={delivery.id}
                delivery={delivery}
                vendor={mockVendors.find(v => v.id === delivery.vendorId)}
              />
            ))}
            {lowStockItems.length > 0 && (
              <div className="card p-4 border-warning bg-warning/5">
                <div className="flex items-center space-x-2 mb-3">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  <h3 className="font-medium">Low Stock Alert</h3>
                </div>
                <p className="text-sm text-textMuted mb-2">
                  {lowStockItems.length} ingredient{lowStockItems.length > 1 ? 's' : ''} below reorder threshold
                </p>
                <div className="space-y-1">
                  {lowStockItems.slice(0, 3).map((item) => (
                    <div key={item.id} className="text-xs text-textMuted">
                      • {item.name}: {item.currentStock} {item.unitType === 'weight' ? 'kg' : 'units'} remaining
                    </div>
                  ))}
                  {lowStockItems.length > 3 && (
                    <div className="text-xs text-textMuted">
                      +{lowStockItems.length - 3} more items
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inventory Overview */}
        <div className="lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Inventory Status</h2>
            <button className="text-sm text-accent hover:text-accentHover">View All</button>
          </div>
          <div className="space-y-4">
            {mockIngredients.slice(0, 6).map((ingredient) => (
              <InventoryCard key={ingredient.id} ingredient={ingredient} />
            ))}
          </div>
        </div>

        {/* Prep List */}
        <div className="lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Today's Prep List</h2>
            <div className="flex items-center space-x-2 text-sm text-textMuted">
              <CheckCircle className="h-4 w-4" />
              <span>{prepTasks.filter(t => t.completed).length}/{prepTasks.length} Complete</span>
            </div>
          </div>
          <div className="space-y-3">
            {prepTasks.map((task) => (
              <PrepListItem 
                key={task.id} 
                task={task} 
                onToggle={handlePrepTaskToggle}
              />
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-1">
          <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">Order #{order.externalPosId}</span>
                  <span className="text-sm font-medium">${order.total}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-textMuted">
                  <span className="capitalize">{order.orderType.replace('_', ' ')}</span>
                  <span className="capitalize">
                    <span className={`inline-block w-2 h-2 rounded-full mr-1 ${
                      order.status === 'completed' ? 'bg-success' :
                      order.status === 'preparing' ? 'bg-warning' :
                      'bg-textMuted'
                    }`} />
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Chat Button */}
      <button
        onClick={() => setChatOpen(true)}
        className="fixed bottom-6 right-6 bg-accent hover:bg-accentHover text-white p-4 rounded-full shadow-lg transition-all duration-200 hover:scale-105 z-40"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>

      {/* Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-text/50">
          <div className="w-full max-w-2xl h-[600px] max-h-[80vh]">
            <ChatInterface 
              variant="withTools"
              onClose={() => setChatOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}