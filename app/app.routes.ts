import { Routes } from '@angular/router';
 import { Home } from './layout/home/home';
 import { About } from './layout/about/about';
import { Contact } from './layout/contact/contact';
import { Notfound } from './notfound/notfound';
import { Dashboard } from './dashboard/dashboard';
import { Layout } from './layout/layout';
import { Home as HomeDashboard } from './dashboard/home/home';
import { AboutDashboard as AboutDashboard } from './dashboard/about/about';
import { Contact as ContactUsDashboard } from './dashboard/contact/contact';
import {ServicesDashboardComponent } from './dashboard/services/services';

import { ServicesComponent } from './layout/services/services';



export const routes: Routes = [
   {path:'', component:Layout, children:[
 {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
    {path:'about',component:About},
    {path:'services',component:ServicesComponent},
    {path:'contact',component:Contact},
   
   ]},
   
    {path:"dashboard",component:Dashboard,children:[
         {path:'',redirectTo:'home',pathMatch:'full'},
        {path:'home',component:HomeDashboard},
        {path:'about',component:AboutDashboard},
        {path:'services',component:ServicesDashboardComponent},
        {path:'contact',component:ContactUsDashboard},
      
    ]},
   {path:'**', component:Notfound},
];
