import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { OrderCart } from '../../services/ordercart';

@Component({
  selector: 'app-productlist',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './productlist.html',
  styleUrls: ['./productlist.scss']
})
export class Productlist implements OnInit {

  api = "http://localhost:3000/products";

  products: any[] = [];

  productName: string = '';
  productPrice: number = 0;
  productImage: string = '';

  showModal = false;
  selectedProduct: any = null;

  constructor(
    private http: HttpClient,
    private cartService: OrderCart,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  // GET PRODUCTS FROM JSON SERVER
  loadProducts(): void {
    this.http.get<any[]>(this.api).subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (error) => {
        console.error("Error loading products:", error);
      }
    });
  }

  // ADD PRODUCT
  addProduct() {

  if (
    this.productName.trim() === '' ||
    this.productImage.trim() === '' ||
    this.productPrice <= 0
  ) {
    alert("Please fill all fields.");
    return;
  }

  const newProduct = {
    name: this.productName,
    price: this.productPrice,
    image: this.productImage
  };

  this.http.post(this.api, newProduct).subscribe(() => {

    this.loadProducts();

    this.productName = '';
    this.productPrice = 0;
    this.productImage = '';
  });
}

  confirmAdd(product: any): void {
    this.selectedProduct = product;
    this.showModal = true;
  }

  continueAdd(): void {

  if (this.selectedProduct) {

    const item = {
      name: this.selectedProduct.name,
      price: this.selectedProduct.price,
      image: this.selectedProduct.image,
      quantity: 1
    };

    this.cartService.addToCart(item).subscribe(() => {
      this.router.navigate(['/layout/myorder']);
    });

  }

  this.closeModal();
}

  closeModal(): void {
    this.selectedProduct = null;
    this.showModal = false;
  }
}