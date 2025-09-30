import React, { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { Order } from '../types';

interface OrderFormProps {
  order?: Order | null;
  onSubmit: (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => void;
  onCancel: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ order, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    clientName: '',
    clientPhone: '',
    description: '',
    material: '',
    price: 0,
    deposit: 0,
    deliveryDate: '',
    notes: ''
  });

  useEffect(() => {
    if (order) {
      setFormData({
        clientName: order.clientName,
        clientPhone: order.clientPhone || '',
        description: order.description,
        material: order.material,
        price: order.price,
        deposit: order.deposit,
        deliveryDate: order.deliveryDate ? order.deliveryDate.split('T')[0] : '',
        notes: order.notes || ''
      });
    }
  }, [order]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'deposit' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const remainingAmount = formData.price - formData.deposit;
    
    onSubmit({
      ...formData,
      remainingAmount,
      deliveryDate: formData.deliveryDate || undefined,
      clientPhone: formData.clientPhone || undefined,
      notes: formData.notes || undefined
    });
  };

  const remainingAmount = formData.price - formData.deposit;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md">
        <div className="px-4 md:px-6 py-3 md:py-4 border-b border-gray-200">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900">
            {order ? 'Editar Pedido' : 'Nuevo Pedido'}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4 md:space-y-6">
          {/* Client Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label htmlFor="clientName" className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">
                Nombre del Cliente *
              </label>
              <input
                type="text"
                id="clientName"
                name="clientName"
                value={formData.clientName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2.5 md:py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-base md:text-sm"
              />
            </div>

            <div>
              <label htmlFor="clientPhone" className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">
                Teléfono
              </label>
              <input
                type="tel"
                id="clientPhone"
                name="clientPhone"
                value={formData.clientPhone}
                onChange={handleChange}
                className="w-full px-3 py-2.5 md:py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-base md:text-sm"
              />
            </div>
          </div>

          {/* Order Details */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">
              Descripción del Mueble *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={3}
              className="w-full px-3 py-2.5 md:py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-base md:text-sm"
              placeholder="Ej: Mesa de comedor de 2m x 1m con 6 sillas"
            />
          </div>

          <div>
            <label htmlFor="material" className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">
              Material *
            </label>
            <input
              type="text"
              id="material"
              name="material"
              value={formData.material}
              onChange={handleChange}
              required
              className="w-full px-3 py-2.5 md:py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-base md:text-sm"
              placeholder="Ej: Roble, Pino, MDF, etc."
            />
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">
                Precio Total *
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full px-3 py-2.5 md:py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-base md:text-sm"
              />
            </div>

            <div>
              <label htmlFor="deposit" className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">
                Seña
              </label>
              <input
                type="number"
                id="deposit"
                name="deposit"
                value={formData.deposit}
                onChange={handleChange}
                min="0"
                step="0.01"
                max={formData.price}
                className="w-full px-3 py-2.5 md:py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-base md:text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">
                Resto a Pagar
              </label>
              <div className="w-full px-3 py-2.5 md:py-2 bg-gray-50 border border-gray-300 rounded-md text-gray-900 font-medium text-base md:text-sm">
                ${remainingAmount.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Delivery Date */}
          <div>
            <label htmlFor="deliveryDate" className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">
              Fecha de Entrega Estimada
            </label>
            <input
              type="date"
              id="deliveryDate"
              name="deliveryDate"
              value={formData.deliveryDate}
              onChange={handleChange}
              className="w-full px-3 py-2.5 md:py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-base md:text-sm"
            />
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">
              Notas Adicionales
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2.5 md:py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-base md:text-sm"
              placeholder="Cualquier detalle adicional importante..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 pt-4 md:pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center justify-center px-4 py-2.5 md:py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-colors"
            >
              <X className="h-4 w-4 mr-2" />
              Cancelar
            </button>
            
            <button
              type="submit"
              className="inline-flex items-center justify-center px-4 py-2.5 md:py-2 border border-transparent text-sm font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-colors"
            >
              <Save className="h-4 w-4 mr-2" />
              {order ? 'Actualizar' : 'Guardar'} Pedido
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;