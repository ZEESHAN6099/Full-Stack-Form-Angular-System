import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgClass,NgFor,NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from './cart.service';
import { Product } from '../product.model';
import { CartItem } from './cart.service';

@Component({
  selector: 'app-cart',
  imports: [RouterModule,NgFor,FormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  constructor(private cartService: CartService) {}

  get cartItems(): CartItem[] {
    return this.cartService.getCartItems();
  }
  removeFromCart(productId: string) {
    console.log('Removing item with ID:', productId);
    this.cartService.removeFromCart(productId);
    console.log('Item removed from cart');
  }
  getTotalItems(): number {
    return this.cartService.getTotalItems();
  }

    addToCart(product: Product) {
    console.log('Adding to cart:', product);
    this.cartService.addToCart(product, 1); 
    console.log('Item added to cart:', product.name);
  }
  
  updateQuantity(productId: string, quantity: number) {
    if (quantity < 1) {
      quantity = 1;
    } else if (quantity > 10) {
      quantity = 10;
    }
    
    console.log('Updating quantity for product ID:', productId, 'to:', quantity);
    this.cartService.updateQuantity(productId, quantity);
  }
  
  get cartTotal(): number {
    // return this.cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
    return this.cartItems.reduce((total, item) =>
    total + (Number(item.product.price) || 0) * item.quantity, 0
  );
  }
  get shippingCost(): number {
    return 5.99;
  }
  get tax(): number {
    return 0.1 *(this.cartTotal);
  }
  get total(): number {
    return this.cartTotal + this.shippingCost + this.tax;
  }
}
