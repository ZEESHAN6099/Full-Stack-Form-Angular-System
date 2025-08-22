import { Routes } from '@angular/router';
import { ToDoListComponent } from './to-do-list/to-do-list.component';
import { FormsComponent } from './forms/forms.component';
import { LoginComponent } from './login/login.component';
import { MyStoreComponent } from './my-store/my-store.component';
// import { MenComponent } from './my-store/men/men.component';
// import { WomenComponent } from './my-store/women/women.component';
// import { ElectronicsComponent } from './my-store/electronics/electronics.component';
// import { FurnitureComponent } from './my-store/furniture/furniture.component';
import { CartComponent } from './my-store/cart/cart.component';
import { AdminComponent } from './admin/admin.component';

export const routes: Routes = [
    {
        path: 'TODOLIST',
        component: ToDoListComponent
    },
    {
        path: '',
        component: LoginComponent
    },
    {
        path: 'FORM',
        component: FormsComponent
    },
    {
        path: 'MYSTORE',
        component: MyStoreComponent
    },
    {
        path: 'CART',
        component: CartComponent
    },
    {
        path:'ADMIN',
        component:AdminComponent
    }

];
