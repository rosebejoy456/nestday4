import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Product } from './product/product';
import { Contact } from './contact/contact';
import { Items } from './items/items';
import { Details } from './details/details';

export const routes: Routes = [
    {
        path:'', component: Home
    },
    {
      path:'product', component: Product  
    },
    {
      path:'contact', component: Contact
    },
    {
      path:'details/:id', component: Details
    },
    {
      path:'items', component: Items
    }

];
