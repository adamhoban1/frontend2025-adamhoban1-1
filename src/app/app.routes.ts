import { Routes } from '@angular/router';
import { Users } from './users/users';
import { Home } from './home/home';
import { TestForm } from './test-form/test-form';
import { UserDetailsComponent } from './user-details-component/user-details-component';
import { Auctions } from './auctions/auctions';
import { AuctionForm } from './auction-form/auction-form';
import { Auctiondetails } from './auctiondetails/auctiondetails';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'home', redirectTo: '/'},
    {path: 'user-list', component: Users},
    {path: 'test', component: TestForm},
    {path: 'user-details/:id', component: UserDetailsComponent},
    {path: 'auctions', component: Auctions},
    {path: 'auction-form', component: AuctionForm},
    {path: 'auction-details/:id', component: Auctiondetails}
];
