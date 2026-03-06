import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartItem, OrderCart } from '../../services/ordercart';

@Component({
  selector: 'app-myorder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './myorder.html',
  styleUrls: ['./myorder.scss']
})
export class MyOrder implements OnInit {

  cart: CartItem[] = [];

  constructor(private cartService: OrderCart) {}

  ngOnInit() {
    this.cartService.cart$.subscribe(items => this.cart = items);
  }

  increase(item: CartItem) { this.cartService.increase(item); }
  decrease(item: CartItem) { this.cartService.decrease(item); }
  remove(item: CartItem) { this.cartService.remove(item); }
  clearCart() { this.cartService.clearCart(); }

  checkout() { 
    console.log('Checkout:', this.cart);
    this.cartService.clearCart();
  }

  getTotal() { return this.cartService.getTotal(); }

}