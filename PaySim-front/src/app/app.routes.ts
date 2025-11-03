import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { SigingComponent } from './pages/siging/siging.component';
import { HomeComponent } from './pages/home/home.component';
import { Test1Component } from './testes/test-1/test-1.component';
import { logInGuard } from './guards/log-in.guard';
import { isLoggedInGuard } from './guards/is-logged-in.guard';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { ChatComponent } from './pages/chat/chat.component';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },
    {
        path:'login',
        component:LoginComponent,
        canActivate:[isLoggedInGuard]
    },
    {
        path:'siging',
        component:SigingComponent,
        canActivate:[isLoggedInGuard]
    },
    {
        path:'test',
        component:Test1Component
    },
    {
        path:'home',
        component:HomeComponent,
        canActivate:[logInGuard]
    },
    {
        path:'chat',
        component:ChatComponent,
        canActivate:[logInGuard]
    },
    {
        path:'**',
        component:NotFoundComponent
    }
];
