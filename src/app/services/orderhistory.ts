import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from './ordercart';

export interface OrderHistoryItem {
  items: CartItem[];
  total: number;
  date: Date;
}

@Injectable({
  providedIn: 'root'
})
export class OrderHistory {

  private orderHistory: OrderHistoryItem[] = [];
  private historySubject = new BehaviorSubject<OrderHistoryItem[]>([]);
  history$ = this.historySubject.asObservable();

  constructor() {}

  // Add a completed order to history
  addOrder(items: CartItem[], total: number) {
    const order: OrderHistoryItem = {
      items: [...items],
      total,
      date: new Date()
    };
    this.orderHistory.push(order);
    this.historySubject.next(this.orderHistory);
  }

  getHistory(): OrderHistoryItem[] {
    return this.orderHistory;
  }
}