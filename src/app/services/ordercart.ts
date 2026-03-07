import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CartItem {
  id?: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface OrderHistoryItem {
  id?: number;
  items: CartItem[];
  total: number;
  date: Date;
}

@Injectable({
  providedIn: 'root'
})
export class OrderCart {

  ordersApi = "http://localhost:3000/orders";
  historyApi = "http://localhost:3000/history";

  constructor(private http: HttpClient) {}

  // ADD ITEM TO CART
  addToCart(item: CartItem) {
    return this.http.post<CartItem>(this.ordersApi, item);
  }

  // GET CART ITEMS
  getCart(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(this.ordersApi);
  }

  // DELETE ITEM FROM CART
  remove(id:number) {
    return this.http.delete(`${this.ordersApi}/${id}`);
  }

  // CLEAR CART (delete all items)
  clearCart(items: CartItem[]) {
    items.forEach(item => {
      this.http.delete(`${this.ordersApi}/${item.id}`).subscribe();
    });
  }

  // COMPLETE ORDER
  completeOrder(items:CartItem[], total:number){

    const order: OrderHistoryItem = {
      items: items,
      total: total,
      date: new Date()
    };

    return this.http.post(this.historyApi, order);
  }

  // GET ORDER HISTORY
  getOrderHistory(): Observable<OrderHistoryItem[]> {
    return this.http.get<OrderHistoryItem[]>(this.historyApi);
  }

}