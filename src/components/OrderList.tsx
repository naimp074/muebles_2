import React from 'react';
import { CreditCard as Edit, Trash2, CheckCircle, Clock, Play, Phone, Calendar, Package } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderListProps {
  orders: Order[];
  onEdit: (order: Order) => void;
  onDelete: (id: string) => void;
  onMarkAsPaid: (id: string) => void;
  onUpdateStatus: (id: string, updates: Partial<Order>) => void;
}

const OrderList: React.FC<OrderListProps> = ({ 
  orders, 
  onEdit, 
  onDelete, 
  onMarkAsPaid, 
  onUpdateStatus 
}) => {
  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 'Pendiente';
      case 'in-progress': return 'En Proceso';
      case 'completed': return 'Completado';
      default: return status;
    }
  };

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return Clock;
      case 'in-progress': return Play;
      case 'completed': return CheckCircle;
      default: return Package;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const sortedOrders = [...orders].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  if (orders.length === 0) {
    return (
      <div className="text-center py-8 md:py-12">
        <Package className="mx-auto h-10 w-10 md:h-12 md:w-12 text-gray-400" />
        <h3 className="mt-2 text-sm md:text-base font-medium text-gray-900">No hay pedidos</h3>
        <p className="mt-1 text-sm text-gray-500">Comienza agregando tu primer pedido.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <h2 className="text-xl md:text-2xl font-bold text-gray-900">Gestión de Pedidos</h2>
      
      <div className="grid gap-4 md:gap-6">
        {sortedOrders.map((order) => {
          const StatusIcon = getStatusIcon(order.status);
          
          return (
            <div key={order.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`inline-flex items-center px-2 py-1 md:px-2.5 md:py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      <StatusIcon className="w-3 h-3 mr-1 md:mr-1" />
                      {getStatusText(order.status)}
                    </div>
                    <span className="text-xs md:text-sm text-gray-500">#{order.id.slice(-6)}</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onEdit(order)}
                      className="p-1.5 md:p-2 text-gray-400 hover:text-blue-600 transition-colors"
                      title="Editar"
                    >
                      <Edit className="h-3.5 w-3.5 md:h-4 md:w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(order.id)}
                      className="p-1.5 md:p-2 text-gray-400 hover:text-red-600 transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 className="h-3.5 w-3.5 md:h-4 md:w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-4 md:space-y-0 md:grid md:grid-cols-1 lg:grid-cols-3 md:gap-6">
                  {/* Client Info */}
                  <div className="space-y-2 md:space-y-3">
                    <h3 className="text-base md:text-lg font-semibold text-gray-900">{order.clientName}</h3>
                    {order.clientPhone && (
                      <div className="flex items-center text-xs md:text-sm text-gray-600">
                        <Phone className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                        {order.clientPhone}
                      </div>
                    )}
                    <div className="flex items-center text-xs md:text-sm text-gray-600">
                      <Calendar className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                      {formatDate(order.createdAt)}
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className="space-y-2 md:space-y-3">
                    <div>
                      <h4 className="text-sm md:text-base font-medium text-gray-900">Descripción:</h4>
                      <p className="text-xs md:text-sm text-gray-600">{order.description}</p>
                    </div>
                    <div>
                      <h4 className="text-sm md:text-base font-medium text-gray-900">Material:</h4>
                      <p className="text-xs md:text-sm text-gray-600">{order.material}</p>
                    </div>
                    {order.deliveryDate && (
                      <div>
                        <h4 className="text-sm md:text-base font-medium text-gray-900">Fecha de Entrega:</h4>
                        <p className="text-xs md:text-sm text-gray-600">{formatDate(order.deliveryDate)}</p>
                      </div>
                    )}
                  </div>

                  {/* Financial Info */}
                  <div className="space-y-2 md:space-y-3">
                    <div className="bg-gray-50 p-3 md:p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-1 md:mb-2">
                        <span className="text-xs md:text-sm font-medium text-gray-600">Precio Total:</span>
                        <span className="text-base md:text-lg font-bold text-gray-900">${order.price.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center mb-1 md:mb-2">
                        <span className="text-xs md:text-sm text-gray-600">Seña:</span>
                        <span className="text-xs md:text-sm font-medium text-green-600">${order.deposit.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs md:text-sm text-gray-600">Resto a Pagar:</span>
                        <span className="text-xs md:text-sm font-medium text-orange-600">${order.remainingAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {order.notes && (
                  <div className="mt-3 md:mt-4 p-3 bg-blue-50 rounded-lg">
                    <h4 className="text-sm md:text-base font-medium text-gray-900 mb-1">Notas:</h4>
                    <p className="text-xs md:text-sm text-gray-600">{order.notes}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="mt-4 md:mt-6 flex flex-col sm:flex-row gap-2 md:gap-3">
                  {order.status === 'pending' && (
                    <button
                      onClick={() => onUpdateStatus(order.id, { status: 'in-progress' })}
                      className="inline-flex items-center justify-center px-3 md:px-4 py-2 border border-transparent text-xs md:text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                    >
                      <Play className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                      Iniciar Trabajo
                    </button>
                  )}
                  
                  {order.status === 'in-progress' && (
                    <button
                      onClick={() => onMarkAsPaid(order.id)}
                      className="inline-flex items-center justify-center px-3 md:px-4 py-2 border border-transparent text-xs md:text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors"
                    >
                      <CheckCircle className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                      Marcar como Pagado
                    </button>
                  )}
                  
                  {order.status === 'completed' && order.paidAt && (
                    <div className="inline-flex items-center justify-center px-3 md:px-4 py-2 text-xs md:text-sm font-medium text-green-800 bg-green-100 rounded-md">
                      <CheckCircle className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                      Pagado el {formatDate(order.paidAt)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderList;