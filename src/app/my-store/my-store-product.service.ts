import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from './product.model';
import { Observable } from 'rxjs';

export interface newShopData{
  productCategory: string;
  productName: string;
  productPrice: number;
  productDescription: string;
  productImage: string;
}

@Injectable({
  providedIn: 'root'
})
export class MyStoreProductService {

 constructor(private http: HttpClient) { }
 url: string = "http://localhost:3000/my-store-products";

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url);
  }

  getProductById(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.url}/${id}`);
  }


  getProductsByCategory(category: string): Observable<Product[]> {

    return new Observable(observer => {
      this.getProducts().subscribe(products => {
        const filteredProducts = products.filter(product =>
          product.category.toLowerCase() === category.toLowerCase()
        );
        observer.next(filteredProducts);
        observer.complete();
      });
    });
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.url, product);
  }

  addProduct(category: string, name: string, price: number, description: string, image: string) {
     let storeUrl = "http://localhost:3000/my-store-products";
     const prodData = { category, name, price, description, image };
     this.http.post(storeUrl, prodData).subscribe(
      (response) => {
        console.log('Product added successfully:', response);
      },
      (error) => {
        console.error('Error adding product:', error);
        // Handle error (e.g., show an error message)
      }
    );

  }
  
  updateProduct(productData: newShopData): Observable<any> {
    const randomId = Math.random().toString(36).substring(2, 10);
    
  
    const product: any = {
      id: randomId,
      name: productData.productName,
      price: productData.productPrice,
      image: productData.productImage,
      category: productData.productCategory,
      description: productData.productDescription
    };
    if(productData.productCategory==  product.category){
      console.log("Same category")

    }
  
    return this.http.post<any>(this.url, product);
  }
}
