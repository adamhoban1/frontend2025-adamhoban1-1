import { Routes } from '@angular/router';
import { Users } from './users/users';
import { Home } from './home/home';
import { userForm } from './user-form/user-form';
import { UserDetailsComponent } from './user-details-component/user-details-component';
import { Auctions } from './auctions/auctions';
import { AuctionForm } from './auction-form/auction-form';
import { Auctiondetails } from './auctiondetails/auctiondetails';
import { LoginComponent } from './login.component/login.component';
import { adminGuard, authGuard } from './auth-guard';
import { BasketPage } from './basket-page/basket-page';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'home', redirectTo: '/'},
    {path: 'user-list', component: Users, canActivate: [adminGuard]},
    {path: 'user-form', component: userForm},
    {path: 'user-details/:id', canActivate: [adminGuard], component: UserDetailsComponent},
    {path: 'auctions', component: Auctions},
    {path: 'auction-form', component: AuctionForm, canActivate: [authGuard]},
    {path: 'auction-details/:id', component: Auctiondetails},
    {path: 'login', component: LoginComponent},
    {path: 'basket', component: BasketPage, canActivate: [authGuard]},

];


