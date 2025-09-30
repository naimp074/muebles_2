import React from 'react';
import { DollarSign, Package, Clock, CheckCircle, TrendingUp, Calendar } from 'lucide-react';
import { Order } from '../types';

interface DashboardProps {
  orders: Order[];
}

const Dashboard: React.FC<DashboardProps> = ({ orders }) => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
  const yearAgo = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());

  const completedOrders = orders.filter(order => order.status === 'completed');
  
  const calculateEarnings = (fromDate: Date, toDate?: Date) => {
    return completedOrders
      .filter(order => {
        if (!order.paidAt) return false;
        const paidDate = new Date(order.paidAt);
        return paidDate >= fromDate && (!toDate || paidDate <= toDate);
      })
      .reduce((sum, order) => sum + order.price, 0);
  };

  const todayEarnings = calculateEarnings(today);
  const weekEarnings = calculateEarnings(weekAgo);
  const monthEarnings = calculateEarnings(monthAgo);
  const yearEarnings = calculateEarnings(yearAgo);

  const pendingOrders = orders.filter(order => order.status === 'pending');
  const inProgressOrders = orders.filter(order => order.status === 'in-progress');
  
  const totalPendingPayments = orders
    .filter(order => order.status !== 'completed')
    .reduce((sum, order) => sum + order.remainingAmount, 0);

  const totalDeposits = orders.reduce((sum, order) => sum + order.deposit, 0);

  const stats = [
    {
      title: 'Ganancias Hoy',
      value: `$${todayEarnings.toLocaleString()}`,
      icon: DollarSign,
      bgColor: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      title: 'Ganancias Esta Semana',
      value: `$${weekEarnings.toLocaleString()}`,
      icon: TrendingUp,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Ganancias Este Mes',
      value: `$${monthEarnings.toLocaleString()}`,
      icon: Calendar,
      bgColor: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      title: 'Ganancias Este Año',
      value: `$${yearEarnings.toLocaleString()}`,
      icon: TrendingUp,
      bgColor: 'bg-amber-100',
      iconColor: 'text-amber-600'
    }
  ];

  const orderStats = [
    {
      title: 'Pedidos Pendientes',
      value: pendingOrders.length,
      icon: Clock,
      bgColor: 'bg-yellow-100',
      iconColor: 'text-yellow-600'
    },
    {
      title: 'En Proceso',
      value: inProgressOrders.length,
      icon: Package,
      bgColor: 'bg-orange-100',
      iconColor: 'text-orange-600'
    },
    {
      title: 'Completados',
      value: completedOrders.length,
      icon: CheckCircle,
      bgColor: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      title: 'Total Pedidos',
      value: orders.length,
      icon: Package,
      bgColor: 'bg-gray-100',
      iconColor: 'text-gray-600'
    }
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Earnings Stats */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Resumen de Ganancias</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                  <p className="text-lg md:text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} rounded-full p-2 md:p-3`}>
                  <stat.icon className={`h-4 w-4 md:h-6 md:w-6 ${stat.iconColor}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Stats */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Estado de Pedidos</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {orderStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                  <p className="text-lg md:text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} rounded-full p-2 md:p-3`}>
                  <stat.icon className={`h-4 w-4 md:h-6 md:w-6 ${stat.iconColor}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Financial Summary */}
      <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
        <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">Resumen Financiero</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="text-center p-3 md:p-4 bg-blue-50 rounded-lg">
            <p className="text-xs md:text-sm font-medium text-blue-600 mb-1">Total en Señas</p>
            <p className="text-lg md:text-2xl font-bold text-blue-900">${totalDeposits.toLocaleString()}</p>
          </div>
          <div className="text-center p-3 md:p-4 bg-orange-50 rounded-lg">
            <p className="text-xs md:text-sm font-medium text-orange-600 mb-1">Pagos Pendientes</p>
            <p className="text-lg md:text-2xl font-bold text-orange-900">${totalPendingPayments.toLocaleString()}</p>
          </div>
          <div className="text-center p-3 md:p-4 bg-green-50 rounded-lg">
            <p className="text-xs md:text-sm font-medium text-green-600 mb-1">Ganancias Totales</p>
            <p className="text-lg md:text-2xl font-bold text-green-900">${yearEarnings.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;