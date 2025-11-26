import { Routes } from '@angular/router';
import { Users } from './users/users';
import { Home } from './home/home';
import { TestForm } from './test-form/test-form';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'home', redirectTo: '/'},
    {path: 'user-list', component: Users},
    {path: 'test', component: TestForm}
];
