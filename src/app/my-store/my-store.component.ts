import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MyStoreProductService } from './my-store-product.service';
import { CategoryComponent } from './category/category.component';

@Component({
  selector: 'app-my-store',
  imports: [RouterModule, CategoryComponent],
  templateUrl: './my-store.component.html',
  styleUrl: './my-store.component.css'
})
export class MyStoreComponent {
  constructor(public myStoreProductService: MyStoreProductService) {}
  ngOnInit() {
    this.myStoreProductService.getProducts().subscribe( data =>{
      console.log(data);
    })
  }
  // You can add more methods or properties as needed for your store component
}
