import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OrderCart } from '../../services/ordercart';

@Component({
  selector: 'app-myorder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './myorder.html',
  styleUrls: ['./myorder.scss']
})
export class MyOrder implements OnInit {

  cart: any[] = [];

  constructor(
    private cartService: OrderCart,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getCart().subscribe(data => {
      this.cart = data;
    });
  }

  remove(item: any) {
    this.cartService.remove(item.id).subscribe(() => {
      this.loadCart();
    });
  }

  checkout() {

  console.log("Checkout clicked");

  const total = this.getTotal();

  this.cartService.completeOrder(this.cart, total).subscribe(() => {

    this.cart.forEach(item => {
      this.cartService.remove(item.id).subscribe();
    });

    this.router.navigate(['/layout/orderhistory']);

  });

}
  getTotal() {
    return this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

}