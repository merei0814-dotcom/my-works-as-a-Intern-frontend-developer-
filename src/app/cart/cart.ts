import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Product {
  id: number;
  name: string;
  price: number;
  image?: string;
  description: string;
  rating: number;
  brand: string;
  stock: number;
}

interface CartItem {
  product: Product;
  quantity: number;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cart: CartItem[] = [];

  constructor() {
    this.loadCart();
  }

  saveCart() {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(
      'cart',
      JSON.stringify(this.cart)
    );
  }

  loadCart() {
    if (typeof localStorage === 'undefined') {
      return;
    }

    const cart = localStorage.getItem('cart');

    if (cart) {
      this.cart = JSON.parse(cart);
    }
  }

  addToCart(product: Product) {
    const existingItem = this.cart.find(
      item => item.product.id === product.id
    );

    if (existingItem) {
      existingItem.quantity++;
    }

    this.saveCart();
  }

  decreaseQuantity(product: Product) {
    const existingItem = this.cart.find(
      item => item.product.id === product.id
    );

    if (!existingItem) {
      return;
    }

    existingItem.quantity--;

    if (existingItem.quantity <= 0) {
      this.removeFromCart(product);
      return;
    }

    this.saveCart();
  }

  removeFromCart(product: Product) {
    this.cart = this.cart.filter(
      item => item.product.id !== product.id
    );

    this.saveCart();
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  get totalSum(): number {
    return this.cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }
}
