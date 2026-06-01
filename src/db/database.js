import Dexie from 'dexie';

export const db = new Dexie('VentasAppDB');

db.version(1).stores({
  users: '++id, username, password, role',
  products: '++id, name, stock, price, category',
  sales: '++id, date, total, paymentMethod, clientName',
  debts: '++id, date, clientName, amount, status', // status: 'pendiente' o 'pagado'
  notes: '++id, title, content, date, color'
});
