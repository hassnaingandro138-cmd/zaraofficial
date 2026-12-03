import { formatPKR } from '../data/products';
import { CartItem, OrderRecord, Product, SizeOption } from '../types';

export const WHATSAPP_NUMBER_INTL = '923138344536';
export const WHATSAPP_DISPLAY_NUMBER = '0313-8344536';

export function buildWhatsAppChatUrl(message?: string): string {
  if (!message) {
    return `https://wa.me/${WHATSAPP_NUMBER_INTL}`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(params: {
  product: Product;
  size: SizeOption;
  color?: string;
  quantity?: number;
}): string {
  const { product, size, color, quantity = 1 } = params;
  const resolvedColor = color || product.colors[0]?.name || 'Standard';
  const total = product.price * quantity;

  const lines = [
    'Assalam-o-Alaikum Zara Oficial!',
    'I would like to purchase this product:',
    '',
    `*Product:* ${product.name}`,
    `*Color:* ${resolvedColor}`,
    `*Size:* ${size}`,
    `*Quantity:* ${quantity}`,
    `*Price:* ${formatPKR(product.price)}`,
    ...(quantity > 1 ? [`*Total:* ${formatPKR(total)}`] : []),
    '',
    'Please confirm availability and Cash on Delivery details.'
  ];

  return buildWhatsAppChatUrl(lines.join('\n'));
}

export function buildCartWhatsAppUrl(params: {
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  orderTotal: number;
  customer?: {
    name?: string;
    phone?: string;
    city?: string;
    address?: string;
    paymentMethod?: 'COD' | 'CARD';
  };
}): string {
  const { items, subtotal, shippingFee, orderTotal, customer } = params;

  const itemLines = items.map(
    (item, index) =>
      `${index + 1}. ${item.name} (${item.color}, Size ${item.size}) × ${item.quantity} — ${formatPKR(
        item.price * item.quantity
      )}`
  );

  const lines = [
    'Assalam-o-Alaikum Zara Oficial!',
    'I would like to place a purchase order:',
    '',
    '*Items:*',
    ...itemLines,
    '',
    `*Subtotal:* ${formatPKR(subtotal)}`,
    `*Delivery:* ${shippingFee === 0 ? 'Complimentary' : formatPKR(shippingFee)}`,
    `*Total Payable:* ${formatPKR(orderTotal)}`
  ];

  if (customer && (customer.name || customer.phone || customer.address)) {
    lines.push('');
    lines.push('*Delivery Details:*');
    if (customer.name) lines.push(`Name: ${customer.name}`);
    if (customer.phone) lines.push(`Phone: ${customer.phone}`);
    if (customer.city) lines.push(`City: ${customer.city}`);
    if (customer.address) lines.push(`Address: ${customer.address}`);
    if (customer.paymentMethod) {
      lines.push(
        `Payment: ${customer.paymentMethod === 'COD' ? 'Cash on Delivery (COD)' : 'Card / Bank Transfer'}`
      );
    }
  }

  return buildWhatsAppChatUrl(lines.join('\n'));
}

export function buildOrderWhatsAppUrl(order: OrderRecord): string {
  const itemLines = order.items.map(
    (item, index) =>
      `${index + 1}. ${item.name} (${item.color}, Size ${item.size}) × ${item.quantity} — ${formatPKR(
        item.price * item.quantity
      )}`
  );

  const lines = [
    'Assalam-o-Alaikum Zara Oficial!',
    `New Purchase Order Confirmed (#${order.orderId}):`,
    '',
    '*Customer Details:*',
    `Name: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `City: ${order.city}`,
    `Address: ${order.address} (${order.postalCode})`,
    `Payment: ${order.paymentMethod === 'COD' ? 'Cash on Delivery (COD)' : 'Card / Bank Transfer'}`,
    '',
    '*Purchased Products:*',
    ...itemLines,
    '',
    `*Total Payable:* ${formatPKR(order.total)}`,
    '',
    'Please confirm dispatch timeline. Thank you!'
  ];

  return buildWhatsAppChatUrl(lines.join('\n'));
}
