import { Injectable } from '@angular/core';
import { MyStoreProductService } from '../my-store-product.service';
import { HttpClient } from '@angular/common/http';
import { Product } from '../product.model';

// export interface Product {
//   id: number;
//   name: string;
//   price: number;
//   image: string;
//   category: string;
// }

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  url:string="http://localhost:3000/my-store-products"
  constructor(private http:HttpClient) { }



  // constructor(private myStoreProductService: MyStoreProductService) {}
  //  products: Product[] = [];
  // getProducts(): Product[] {
  //   return this.myStoreProductService.getProducts().subscribe(products => {
  //     this.myStoreProductService.products = products;
  //     return products;

  //   });
  // }

getAllData(){
  return this.http.get<Product[]>(this.url);
}
      







  // addToCart(product: Product, quantity: number = 1) {

  //   console.log('Adding to cart:', product);
  //   const existingItem = this.cartItems.find(item => item.product.id === product.id);
    
  //   if (existingItem) {
  //     existingItem.quantity += quantity;
  //   } else {
  //     this.cartItems.push({ product, quantity: quantity });
  //   }
    
  //   console.log('Item added to cart:', product.name);
  //   console.log('Current cart items:', this.cartItems);
  // }

  addToCart(product: Product, quantity: number = 1){
    this.cartItems.push({ product, quantity: quantity });
    this.http.post(this.url,product).subscribe(data=>{
      console.log(data);
    })

  }

  removeFromCart(productId: string) {
    this.cartItems = this.cartItems.filter(item => item.product.id !== productId);
  }

  updateQuantity(productId: string, quantity: number) {
    const item = this.cartItems.find(item => item.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
      }
    }
  }

  getCartItems(): CartItem[] {
    return [...this.cartItems];
  }

  getTotalItems(): number {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  clearCart() {
    this.cartItems = [];
  }
//   updateCart(product: Product, quantity: number){
//     return this.cartItems.map((CartItem) => { 
//       if (CartItem.product.id === product.id) {
//         return { ...CartItem, quantity: CartItem.quantity + 1 };
//       }   
//   })
// }
// getCartItemById(productId: number): CartItem | undefined {
//     return this.cartItems.find(item => item.product.id === productId);
//   }
}