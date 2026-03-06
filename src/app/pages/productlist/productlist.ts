import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { OrderCart } from '../../services/ordercart';

@Component({
  selector: 'app-productlist',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productlist.html',
  styleUrls: ['./productlist.scss']
})
export class Productlist {

  productName = '';
  productPrice = 0;
  productImage = '';

  products: any[] = [
    { name: 'Espresso', price: 80, image: 'https://blogstudio.s3.theshoppad.net/coffeeheroau/ec178d83e5f597b162cda1e60cb64194.jpg' },
    { name: 'Cappuccino', price: 120, image: 'https://www.foodandwine.com/thmb/0cJWTx1_qsIJJE74hWLZ5rHWvsE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Partners-Cappuccino-FT-BLOG0523-d2eed8fcd48d464282176339908662f7.jpg' },
    { name: 'Latte', price: 110, image: 'https://coffeebros.com/cdn/shop/articles/latte-vs-flat-white-all-differences-explained.jpg?v=1676581028' }
  ];

  showModal = false;
  selectedProduct: any = null;

  constructor(private cartService: OrderCart, private router: Router) {}

  addProduct() {
    if (this.productName && this.productPrice && this.productImage) {
      this.products.push({
        name: this.productName,
        price: this.productPrice,
        image: this.productImage
      });
      this.productName = '';
      this.productPrice = 0;
      this.productImage = '';
    }
  }

  confirmAdd(product: any) {
    this.selectedProduct = product;
    this.showModal = true;
  }

  continueAdd() {
    if (this.selectedProduct) {
      this.cartService.addToCart(this.selectedProduct);
    }
    this.closeModal();
    this.router.navigate(['/myorder']); // Navigate to My Order page
  }

  closeModal() {
    this.selectedProduct = null;
    this.showModal = false;
  }
}