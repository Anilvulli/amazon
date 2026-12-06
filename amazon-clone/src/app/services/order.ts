import { Injectable } from '@angular/core';
import { Order } from '../models/order';
@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly ORDER_KEY = 'amazon_orders_';
  private getUserId(): number | null {
    const id = localStorage.getItem('amazon_current_user');
    return id ? Number(id) : null;
  }
  private isAdmin(): boolean {
    const savedUsers = localStorage.getItem('amazon_users');
    const currentUserId = this.getUserId();
    if (!savedUsers || !currentUserId) return false;
    try {
      const users = JSON.parse(savedUsers);
      const user = users.find(
        (u: any) => Number(u.id) === currentUserId
      );
      return user?.role === 'admin';
    } catch {
      return false;
    }
  }
  getOrders(): Order[] {
    const userId = this.getUserId();
    if (!userId) return [];
    return this.readOrders(userId);
  }
  private readOrders(userId: number): Order[] {
    const savedOrders = localStorage.getItem(
      this.ORDER_KEY + userId
    );
    try {
      const orders: Order[] = savedOrders
        ? JSON.parse(savedOrders)
        : [];
      return orders.map(order => ({
        ...order,
        orderDate: new Date(order.orderDate)
      }));
    } catch {
      return [];
    }
  }
  private saveOrdersForUser(
    userId: number,
    orders: Order[]
  ): void {
    localStorage.setItem(
      this.ORDER_KEY + userId,
      JSON.stringify(orders)
    );
  }
  placeOrder(
    order: Omit<Order, 'id' | 'orderDate' | 'status'>
  ): Order {
    const userId = this.getUserId();
    if (!userId || this.isAdmin()) {
      throw new Error('Only a logged-in customer can place an order.');
    }
    const orders = this.readOrders(userId);
    const newOrder: Order = {
      ...order,
      id: Date.now(),
      orderDate: new Date(),
      status: 'Pending'
    };
    orders.unshift(newOrder);
    this.saveOrdersForUser(userId, orders);
    return newOrder;
  }
  getAllOrdersForAdmin(): Order[] {
    if (!this.isAdmin()) {
      return [];
    }
    const savedUsers = localStorage.getItem('amazon_users');
    if (!savedUsers) return [];
    try {
      const users = JSON.parse(savedUsers);
      let allOrders: Order[] = [];
      users
        .filter((user: any) => user.role !== 'admin')
        .forEach((user: any) => {
          const orders = this.readOrders(Number(user.id));
          allOrders.push(...orders);
        });
      return allOrders.sort(
        (a, b) =>
          new Date(b.orderDate).getTime() -
          new Date(a.orderDate).getTime()
      );
    } catch {
      return [];
    }
  }
  private findOrderOwner(orderId: number): number | null {
    const savedUsers = localStorage.getItem('amazon_users');
    if (!savedUsers) return null;
    try {
      const users = JSON.parse(savedUsers);
      for (const user of users) {
        const orders = this.readOrders(Number(user.id));
        if (orders.some(order => order.id === orderId)) {
          return Number(user.id);
        }
      }
    } catch {
      return null;
    }
    return null;
  }
  getOrderById(id: number): Order | undefined {
    if (this.isAdmin()) {
      const ownerId = this.findOrderOwner(id);
      return ownerId
        ? this.readOrders(ownerId).find(order => order.id === id)
        : undefined;
    }
    return this.getOrders().find(order => order.id === id);
  }
  updateOrderStatus(
    id: number,
    status: Order['status']
  ): void {
    const ownerId = this.isAdmin()
      ? this.findOrderOwner(id)
      : this.getUserId();
    if (!ownerId) return;
    const orders = this.readOrders(ownerId);
    const order = orders.find(item => item.id === id);
    if (!order) return;
    if (!this.isAdmin()) {
      if (
        status !== 'Cancelled' ||
        order.status !== 'Pending'
      ) {
        return;
      }
    }
    order.status = status;

    this.saveOrdersForUser(ownerId, orders);
  }
  cancelOrder(id: number): void {
    this.updateOrderStatus(id, 'Cancelled');
  }
}