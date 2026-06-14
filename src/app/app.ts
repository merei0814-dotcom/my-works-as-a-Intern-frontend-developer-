import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Cart } from './cart/cart';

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

interface ApiProduct {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  description: string;
  rating: number;
  brand: string;
  stock: number;
}

interface ApiResponse {
  products: ApiProduct[];
}

interface Category {
  title: string;
  products: Product[];
}

interface CartItem {
  product: Product;
  quantity: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, RouterLink, Cart],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private http = inject(HttpClient);
  private router = inject(Router);

  searchQuery = '';
  isLoading = true;
  selectedProduct: Product | null = null;
  cart: CartItem[] = [];
  magnumStore: Category[] = [];

  constructor() {
    this.loadCart();
    this.loadProducts();

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.loadCart();
      }
    });
  }

  openModal(product: Product) {
    this.selectedProduct = product;
  }

  closeModal() {
    this.selectedProduct = null;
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

  loadProducts() {
    this.http
      .get<ApiResponse>('https://dummyjson.com/products?limit=10')
      .subscribe({
        next: (response) => {
          this.magnumStore = [
            {
              title: 'Товары',
              products: response.products.map(product => ({
                id: product.id,
                name: product.title,
                price: product.price,
                image: product.thumbnail,
                description: product.description,
                rating: product.rating,
                brand: product.brand,
                stock: product.stock
              }))
            }
          ];

          this.isLoading = false;
        },

        error: (error) => {
          this.isLoading = false;
          console.error(error);
        }
      });
  }

  get filteredStore() {
    if (!this.searchQuery.trim()) {
      return this.magnumStore;
    }

    return this.magnumStore
      .map(category => ({
        ...category,
        products: category.products.filter(product =>
          product.name
            .toLowerCase()
            .includes(this.searchQuery.toLowerCase())
        )
      }))
      .filter(category => category.products.length > 0);
  }

  get isCartPage(): boolean {
    return this.router.url.startsWith('/cart');
  }

  addToCart(product: Product) {
    const existingItem = this.cart.find(
      item => item.product.id === product.id
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cart.push({
        product,
        quantity: 1
      });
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

  get totalSum(): number {
    return this.cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }
}
