import React, { useState, useEffect } from 'react';
import { Plus, DollarSign, Calendar, Package, TrendingUp, Menu, X } from 'lucide-react';
import Dashboard from './components/Dashboard';
import OrderList from './components/OrderList';
import OrderForm from './components/OrderForm';
import { Order, OrderStatus } from './types';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'orders' | 'new-order'>('dashboard');
  const [orders, setOrders] = useState<Order[]>([]);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Cargar datos del localStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem('furniture-orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  // Guardar datos en localStorage
  useEffect(() => {
    localStorage.setItem('furniture-orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    setOrders(prev => [...prev, newOrder]);
  };

  const updateOrder = (id: string, updates: Partial<Order>) => {
    setOrders(prev => prev.map(order => 
      order.id === id ? { ...order, ...updates } : order
    ));
  };

  const deleteOrder = (id: string) => {
    setOrders(prev => prev.filter(order => order.id !== id));
  };

  const markAsPaid = (id: string) => {
    const order = orders.find(o => o.id === id);
    if (order) {
      updateOrder(id, { 
        status: 'completed' as OrderStatus, 
        paidAt: new Date().toISOString() 
      });
    }
  };

  return (
    <div className="min-h-screen bg-amber-50 pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-amber-900 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Package className="h-6 w-6 md:h-8 md:w-8 text-amber-100 mr-2 md:mr-3" />
              <h1 className="text-xl md:text-2xl font-bold text-amber-100">MueblesPro</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'dashboard'
                    ? 'bg-amber-800 text-white'
                    : 'text-amber-200 hover:bg-amber-800 hover:text-white'
                }`}
              >
                <TrendingUp className="h-4 w-4 mr-2" />
                Dashboard
              </button>
              
              <button
                onClick={() => setCurrentView('orders')}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'orders'
                    ? 'bg-amber-800 text-white'
                    : 'text-amber-200 hover:bg-amber-800 hover:text-white'
                }`}
              >
                <Calendar className="h-4 w-4 mr-2" />
                Pedidos
              </button>
              
              <button
                onClick={() => setCurrentView('new-order')}
                className="flex items-center px-3 py-2 rounded-md text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors"
              >
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Pedido
              </button>
            </nav>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-amber-200 hover:bg-amber-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
          
          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-amber-800 mt-4 pt-4">
              <nav className="flex flex-col space-y-2">
                <button
                  onClick={() => {
                    setCurrentView('dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                    currentView === 'dashboard'
                      ? 'bg-amber-800 text-white'
                      : 'text-amber-200 hover:bg-amber-800 hover:text-white'
                  }`}
                >
                  <TrendingUp className="h-4 w-4 mr-3" />
                  Dashboard
                </button>
                
                <button
                  onClick={() => {
                    setCurrentView('orders');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                    currentView === 'orders'
                      ? 'bg-amber-800 text-white'
                      : 'text-amber-200 hover:bg-amber-800 hover:text-white'
                  }`}
                >
                  <Calendar className="h-4 w-4 mr-3" />
                  Pedidos
                </button>
                
                <button
                  onClick={() => {
                    setCurrentView('new-order');
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center px-3 py-3 rounded-md text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors"
                >
                  <Plus className="h-4 w-4 mr-3" />
                  Nuevo Pedido
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
        {currentView === 'dashboard' && <Dashboard orders={orders} />}
        
        {currentView === 'orders' && (
          <OrderList 
            orders={orders} 
            onEdit={(order) => {
              setEditingOrder(order);
              setCurrentView('new-order');
            }}
            onDelete={deleteOrder}
            onMarkAsPaid={markAsPaid}
            onUpdateStatus={updateOrder}
          />
        )}
        
        {currentView === 'new-order' && (
          <OrderForm 
            order={editingOrder}
            onSubmit={(data) => {
              if (editingOrder) {
                updateOrder(editingOrder.id, data);
              } else {
                addOrder(data);
              }
              setEditingOrder(null);
              setCurrentView('orders');
            }}
            onCancel={() => {
              setEditingOrder(null);
              setCurrentView('orders');
            }}
          />
        )}
      </main>
      
      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="grid grid-cols-3 h-16">
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
              currentView === 'dashboard'
                ? 'text-amber-600 bg-amber-50'
                : 'text-gray-500 hover:text-amber-600'
            }`}
          >
            <TrendingUp className="h-5 w-5" />
            <span className="text-xs font-medium">Dashboard</span>
          </button>
          
          <button
            onClick={() => setCurrentView('orders')}
            className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
              currentView === 'orders'
                ? 'text-amber-600 bg-amber-50'
                : 'text-gray-500 hover:text-amber-600'
            }`}
          >
            <Calendar className="h-5 w-5" />
            <span className="text-xs font-medium">Pedidos</span>
          </button>
          
          <button
            onClick={() => setCurrentView('new-order')}
            className="flex flex-col items-center justify-center space-y-1 text-white bg-green-600 hover:bg-green-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span className="text-xs font-medium">Nuevo</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;