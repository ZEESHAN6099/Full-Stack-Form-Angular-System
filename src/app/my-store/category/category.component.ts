import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../cart/cart.service';
import { FormsModule } from '@angular/forms';
import { MyStoreProductService } from '../my-store-product.service';
import { Product } from '../product.model';

@Component({
  selector: 'app-category',
  imports: [CommonModule, RouterModule, NgIf, FormsModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent implements OnInit {
  categories: string[] = [];
  productsByCategory: { [key: string]: Product[] } = {};
  allProducts: Product[] = [];
  
  pageChange: boolean = false;
  selectedCategory: string | null = null;
  itemQuantities: { [key: string]: number } = {};

  constructor(
    private cartService: CartService,
    private productService: MyStoreProductService
  ) {}

  ngOnInit(): void {

    this.productService.getProducts().subscribe(products => {
      this.allProducts = products;

      this.categories = [...new Set(products.map(product => product.category))];
      

      this.categories.forEach(category => {
        this.productsByCategory[category] = products.filter(
          product => product.category.toLowerCase() === category.toLowerCase()
        );
      });
      
      console.log("Categories:", this.categories);
      console.log("Products by category:", this.productsByCategory);
    });

    this.cartService.getAllData().subscribe(data => {
      console.log(data);
    });
  }

  onclick(category: string) {
    this.onpageChange();
    this.pageChange = true;
    console.log("Selected category", this.selectedCategory);
    console.log("Button clicked, pageChange set to:", this.pageChange);
    this.selectedCategory = category;
  }

  onpageChange() {
    this.pageChange = !this.pageChange;
    if (!this.pageChange) {
      this.selectedCategory = null;
    }
  }

  addToCart(item: any, categoryName: string) {

    const product: Product = {
      id: item.id,
      name: item.name,
      image: item.image || item.imageUrl,
      price: item.price,
      category: categoryName,
    };
    this.cartService.addToCart(product);
  }
}
