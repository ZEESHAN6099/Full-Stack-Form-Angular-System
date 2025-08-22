export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

// Backend API endpoints:
// GET /my-store-products - get all products
// GET /my-store-products/:id - get product by ID
// POST /my-store-products - create a new product

// The following static data is kept for reference but commented out
// as we're now fetching data from the backend API

// export const MEN_PRODUCTS: Product[] = [
//   {
//     id: 1,
//     name: 'Casual Shirt',
//     price: 29.99,
//     image: 'https://images.unsplash.com/photo-1593030103066-0093718efeb9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'men'
//   },
//   {
//     id: 2,
//     name: 'Formal Pants',
//     price: 49.99,
//     image: 'https://images.unsplash.com/photo-1541098479934-4d503fba2d43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'men'
//   },
//   {
//     id: 3,
//     name: 'Running Shoes',
//     price: 89.99,
//     image: 'https://images.unsplash.com/photo-1543076447-215ad9234e4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'men'
//   },
//   {
//     id: 4,
//     name: 'Leather Jacket',
//     price: 199.99,
//     image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'men'
//   },
//   {
//     id: 5,
//     name: 'Casual T-Shirt',
//     price: 19.99,
//     image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'men'
//   },
//   {
//     id: 6,
//     name: 'Dress Shoes',
//     price: 79.99,
//     image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'men'
//   }
// ];

// export const WOMEN_PRODUCTS: Product[] =[
//   {
//     id: 7,
//     name: 'Summer Dress',
//     price: 45.99,
//     image: 'https://images.unsplash.com/photo-1525507119898-00715a71cbdc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'women'
//   },
//   {
//     id: 8,
//     name: 'Blouse Top',
//     price: 29.99,
//     image: 'https://images.unsplash.com/photo-1523381210185-e71d2f47e0d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'women'
//   },
//   {
//     id: 9,
//     name: 'Heels',
//     price: 65.99,
//     image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'women'
//   },
//   {
//     id: 10,
//     name: 'Handbag',
//     price: 39.99,
//     image: 'https://images.unsplash.com/photo-1591204167874-9c45b4c4e5c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'women'
//   },
//   {
//     id: 11,
//     name: 'Jeans',
//     price: 55.99,
//     image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'women'
//   },
//   {
//     id: 12,
//     name: 'Sneakers',
//     price: 75.99,
//     image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'women'
//   }
// ];

// export const ELECTRONICS_PRODUCTS: Product[] = [
//   {
//     id: 13,
//     name: 'Smartphone',
//     price: 699.99,
//     image: 'https://images.unsplash.com/photo-1595941069915-4ebc5197c14a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'electronics'
//   },
//   {
//     id: 14,
//     name: 'Laptop',
//     price: 1299.99,
//     image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'electronics'
//   },
//   {
//     id: 15,
//     name: 'Wireless Headphones',
//     price: 199.99,
//     image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'electronics'
//   },
//   {
//     id: 16,
//     name: 'Smart Watch',
//     price: 249.99,
//     image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'electronics'
//   },
//   {
//     id: 17,
//     name: 'Bluetooth Speaker',
//     price: 89.99,
//     image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'electronics'
//   },
//   {
//     id: 18,
//     name: 'Tablet',
//     price: 399.99,
//     image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'electronics'
//   }
// ];

// export const FURNITURE_PRODUCTS: Product[] = [
//   {
//     id: 19,
//     name: 'Office Chair',
//     price: 149.99,
//     image: 'https://images.unsplash.com/photo-1519947486511-46149fa0a254?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'furniture'
//   },
//   {
//     id: 20,
//     name: 'Dining Table',
//     price: 499.99,
//     image: 'https://images.unsplash.com/photo-1533090368676-1fd25485db88?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'furniture'
//   },
//   {
//     id: 21,
//     name: 'Sofa Set',
//     price: 899.99,
//     image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'furniture'
//   },
//   {
//     id: 22,
//     name: 'Bookshelf',
//     price: 199.99,
//     image: 'https://images.unsplash.com/photo-1503602642458-232111445657?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'furniture'
//   },
//   {
//     id: 23,
//     name: 'Bed Frame',
//     price: 399.99,
//     image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'furniture'
//   },
//   {
//     id: 24,
//     name: 'Desk Lamp',
//     price: 39.99,
//     image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
//     category: 'furniture'
//   }
// ];