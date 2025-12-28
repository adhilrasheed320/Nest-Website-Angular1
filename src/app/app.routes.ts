import { Routes } from '@angular/router';
import { About } from './Pages/about/about';
import { Contact } from './Pages/contact/contact';
import { Service } from './Pages/service/service';
import { Home } from './Pages/home/home';
import { Exinterpolation } from './exinterpolation/exinterpolation';


export const routes: Routes = [
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
    { path: 'service', component: Service },
    { path: 'home', component: Home },
    { path: 'exinterpolation', component:Exinterpolation }
    
    
];