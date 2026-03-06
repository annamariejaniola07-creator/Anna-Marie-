import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Layout } from './layout/layout';
import { Productlist } from './pages/productlist/productlist';
import { Orderhistory } from './pages/orderhistory/orderhistory';
import { MyOrder } from './pages/myorder/myorder';


export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {path:'login', component: Login},
     {
        path: 'layout',
        component: Layout,
        children: [
            {path: '', component: Productlist},
            {path: 'productlist', component: Productlist},
            {path: 'myorder', component: MyOrder},
            {path: 'orderhistory', component: Orderhistory}
        ]
    }
];