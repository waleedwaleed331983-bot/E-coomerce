import { AllorderComponent } from './features/components/allorders/allorder/allorder.component';
import { ProductdetailsComponent } from './features/components/productdetails/productdetails.component';
import { Routes } from '@angular/router';
import { HomeComponent } from './features/components/home/home.component';
import { CategoriesComponent } from './features/components/categories/categories.component';
import { CartComponent } from './features/components/cart/cart.component';
import { ProductsComponent } from './features/components/products/products.component';
import { BrandsComponent } from './features/components/brands/brands.component';
import { RegisterComponent } from './core/components/auth/register/register.component';
import { LoginComponent } from './core/components/auth/login/login.component';
import { NotfoundComponent } from './features/components/notfound/notfound.component';
import { ForgetpasswordComponent } from './core/components/auth/forgetpassword/forgetpassword.component';
import { WishlistComponent } from './features/components/wishlist/wishlist/wishlist.component';
import { ShippingaddressComponent } from './features/components/shippingaddress/shippingaddress/shippingaddress.component';
import { BrandsdeatilsComponent } from './features/components/brandsdetails/brandsdeatils/brandsdeatils.component';
import { CategorydetailsComponent } from './features/components/categorydetails/categorydetails/categorydetails.component';
import { DetailsComponent } from './features/components/details/details/details.component';
import { CartitemsComponent } from './shared/components/cartitems/cartitems/cartitems.component';

export const routes: Routes = [
    {path: '' , redirectTo: 'home' , pathMatch: 'full'},
    {path: 'home' , component: HomeComponent , title: 'home'},
    {path: 'allorders/:id' , component: AllorderComponent , title: 'allorders'},
    {path: 'allorders' , component: AllorderComponent , title: 'allorders'},
    {path: 'cart' , component: CartComponent , title: 'cart'},
    {path: 'shippingaddress/:id' , component: ShippingaddressComponent , title: 'shippingaddress'},
    {path: 'wishlist' , component: WishlistComponent , title: 'wishlist'},
    {path: 'forgetpassword' , component: ForgetpasswordComponent , title: 'forgetpassword'},
    {path: 'product' , component: ProductsComponent , title: 'product'},
    {path: 'productdetails/:id' , component: ProductdetailsComponent , title: 'product details'},
    {path: 'categories' , component: CategoriesComponent , title: 'categories'},
    {path: 'categorydetails/:id' , component: CategorydetailsComponent , title: 'categorydetails'},
    {path: 'brands' , component: BrandsComponent , title: 'brands'},
    {path: 'brandsdetails/:id' , component: BrandsdeatilsComponent , title: 'brandsdetails'},
    {path: 'register' , component: RegisterComponent , title: 'register'},
    {path: 'login' , component: LoginComponent , title: 'login'},
    {path: 'details/:id' , component: DetailsComponent , title: 'details'},
    {path: 'cartitems/:id' , component: CartitemsComponent , title: 'cartitems'},
    {path: '**' , component: NotfoundComponent , title: 'not found'},
];
