import { Routes } from "@angular/router";
import { HomeComponent } from "./shared/features/home/home.component";
import {ShopComponent} from "./products/ui/shop/shop.component";
import {ShoppingCartComponent} from "./products/ui/shopping-cart/shopping-cart.component";
import {ContactComponent} from "./shared/features/contact/contact.component";
import {LoginComponent} from "./auth/login/login.component";
import {adminGuard, authGuard} from "./auth/auth.guard";

export const APP_ROUTES: Routes = [
  {
    path: "login",
    component: LoginComponent,
  },
  {
    path: "home",
    component: HomeComponent,
    canActivate: [authGuard],
  },
  {
    path: "products",
    canActivate: [adminGuard],
    loadChildren: () =>
      import("./products/products.routes").then((m) => m.PRODUCTS_ROUTES)
  },
  { path: "", redirectTo: "home", pathMatch: "full" }
  , {
    path: "list-products-to-shop",
    component: ShopComponent,
    canActivate: [authGuard],
  }, {
    path: "list-shopping-cart",
    component: ShoppingCartComponent,
    canActivate: [authGuard],
  }, {
    path: "contact",
    component: ContactComponent,
  },
];
