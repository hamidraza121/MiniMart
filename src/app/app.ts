import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface User {
  email: string;
  password: string;
  name: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  currentPage: string = 'home';
  
  users: User[] = [];
  currentUser: User | null = null;
  
  loginEmail: string = '';
  loginPassword: string = '';
  signupName: string = '';
  signupEmail: string = '';
  signupPassword: string = '';
  
  products: Product[] = [
    { id: 1, name: 'Milk', price: 50, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400', description: 'Fresh dairy milk 1L' },
    { id: 2, name: 'Bread', price: 40, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', description: 'Whole wheat bread' },
    { id: 3, name: 'Eggs', price: 80, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400', description: 'Farm fresh eggs (12pcs)' },
    { id: 4, name: 'Rice', price: 200, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400', description: 'Basmati rice 5kg' },
    { id: 5, name: 'Sugar', price: 45, image: 'https://images.unsplash.com/photo-1709651808265-977ed7ef78c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3VnYXJ8ZW58MHx8MHx8fDA%3D', description: 'White sugar 1kg' },
    { id: 6, name: 'Tea', price: 150, image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400', description: 'Premium tea 250g' },
    { id: 7, name: 'Oil', price: 180, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400', description: 'Cooking oil 1L' },
    { id: 8, name: 'Salt', price: 20, image: 'https://plus.unsplash.com/premium_photo-1672349888046-361807de476f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FsdHxlbnwwfHwwfHx8MA%3D%3D', description: 'Iodized salt 1kg' },
    { id: 9, name: 'Butter', price: 120, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400', description: 'Fresh butter 500g' },
    { id: 10, name: 'Cheese', price: 250, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400', description: 'Cheddar cheese 200g' },
    { id: 11, name: 'Tomatoes', price: 30, image: 'https://plus.unsplash.com/premium_photo-1725467481377-413f5e6a1fe2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dGFtYXRvfGVufDB8fDB8fHww', description: 'Fresh tomatoes 1kg' },
    { id: 12, name: 'Potatoes', price: 25, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400', description: 'Fresh potatoes 1kg' }
  ];
  
  cart: CartItem[] = [];
  
  customerName: string = '';
  customerAddress: string = '';
  customerPhone: string = '';
  
  orders: any[] = [];

  // Navigation
  goToPage(page: string) {
    this.currentPage = page;
  }

  // Authentication
  login() {
    const user = this.users.find(u => u.email === this.loginEmail && u.password === this.loginPassword);
    if (user) {
      this.currentUser = user;
      this.currentPage = 'products';
      alert('Login successful!');
      this.loginEmail = '';
      this.loginPassword = '';
    } else {
      alert('Invalid credentials!');
    }
  }

  signup() {
    if (this.signupName && this.signupEmail && this.signupPassword) {
      const exists = this.users.find(u => u.email === this.signupEmail);
      if (exists) {
        alert('Email already exists!');
        return;
      }
      this.users.push({
        name: this.signupName,
        email: this.signupEmail,
        password: this.signupPassword
      });
      alert('Signup successful! Please login.');
      this.currentPage = 'login';
      this.signupName = '';
      this.signupEmail = '';
      this.signupPassword = '';
    } else {
      alert('Please fill all fields!');
    }
  }

  logout() {
    this.currentUser = null;
    this.cart = [];
    this.currentPage = 'home';
    alert('Logged out successfully!');
  }

  // Cart operations
  addToCart(product: Product) {
    if (!this.currentUser) {
      alert('Please login first!');
      this.currentPage = 'login';
      return;
    }
    
    const existingItem = this.cart.find(item => item.product.id === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cart.push({ product, quantity: 1 });
    }
    alert('Added to cart!');
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
  }

  updateQuantity(index: number, change: number) {
    this.cart[index].quantity += change;
    if (this.cart[index].quantity <= 0) {
      this.removeFromCart(index);
    }
  }

  getCartTotal(): number {
    return this.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  getCartCount(): number {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  // Checkout
  placeOrder() {
    if (!this.customerName || !this.customerAddress || !this.customerPhone) {
      alert('Please fill all delivery details!');
      return;
    }
    
    if (this.cart.length === 0) {
      alert('Cart is empty!');
      return;
    }

    const order = {
      id: Date.now().toString(),
      items: [...this.cart],
      total: this.getCartTotal(),
      customerName: this.customerName,
      customerAddress: this.customerAddress,
      customerPhone: this.customerPhone,
      date: new Date()
    };

    this.orders.push(order);
    this.cart = [];
    this.customerName = '';
    this.customerAddress = '';
    this.customerPhone = '';
    
    alert('Order placed successfully!');
    this.currentPage = 'orders';
  }
}