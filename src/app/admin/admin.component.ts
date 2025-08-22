import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MyStoreProductService, newShopData } from '../my-store/my-store-product.service';
import { NgModel, FormsModule,FormGroup,FormControl } from '@angular/forms';


@Component({
  selector: 'app-admin',
  imports: [RouterModule, FormsModule],

  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
     constructor(private productService: MyStoreProductService) { }



newData: newShopData = {
  productCategory: '',
  productName: '',
  productPrice: 0,
  productDescription: '',
  productImage: ''
  };


  onSubmit() {
    console.log("Form submitted!");
     if (this.validateForm()) {
      this.enterData();
    }
  }
  clearError(){
    this.newData.productCategory = '';

  }
  validateForm(): boolean {
    if (!this.newData.productCategory || !this.newData.productName || !this.newData.productPrice || !this.newData.productDescription || !this.newData.productImage) {
      alert('Please fill in all fields.');
      return false;
    }
    return true;
  }
enterData() {
  this.productService.updateProduct(this.newData).subscribe(
    (response: any) => {
      console.log('Product added successfully:', response);
      this.newData = {
        productCategory: '',
        productName: '',
        productPrice: 0,
        productDescription: '',
        productImage: ''
      };
    },
    (error: any) => {
      console.error('Error adding product:', error);
    }
  );

  }

}
 
//https://mdbcdn.b-cdn.net/img/Photos/Horizontal/E-commerce/Products/3.webp