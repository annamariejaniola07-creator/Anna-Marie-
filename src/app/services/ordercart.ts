import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface OrderHistoryItem {
  items: CartItem[];
  total: number;
  date: Date;
}

@Injectable({
  providedIn: 'root'
})
export class OrderCart {

  // Cart items
  private cartItems: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartSubject.asObservable();

  // Order history
  private orderHistory: OrderHistoryItem[] = [];
  private historySubject = new BehaviorSubject<OrderHistoryItem[]>([]);
  history$ = this.historySubject.asObservable();

  constructor() { }

  // Add product to cart
  addToCart(product: {name:string, price:number, image:string}) {
    const item = this.cartItems.find(i => i.name === product.name);
    if (item) item.quantity += 1;
    else this.cartItems.push({...product, quantity: 1});
    this.cartSubject.next(this.cartItems);
  }

  // Increase quantity
  increase(item: CartItem) {
    item.quantity += 1;
    this.cartSubject.next(this.cartItems);
  }

  // Decrease quantity
  decrease(item: CartItem) {
    if (item.quantity > 1) item.quantity -= 1;
    else this.remove(item);
    this.cartSubject.next(this.cartItems);
  }

  // Remove item from cart
  remove(item: CartItem) {
    this.cartItems = this.cartItems.filter(i => i.name !== item.name);
    this.cartSubject.next(this.cartItems);
  }

  // Clear all cart items
  clearCart() {
    this.cartItems = [];
    this.cartSubject.next(this.cartItems);
  }

  // Get total price of cart
  getTotal(): number {
    return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  // ✅ Complete order: move cart to history and clear cart
  completeOrder() {
    if (this.cartItems.length === 0) return;
    const order: OrderHistoryItem = {
      items: [...this.cartItems],
      total: this.getTotal(),
      date: new Date()
    };
    this.orderHistory.push(order);
    this.historySubject.next(this.orderHistory); // update subscribers
    this.clearCart(); // clear cart after saving
  }

  // Optional: get order history directly
  getOrderHistory(): OrderHistoryItem[] {
    return this.orderHistory;
  }
}