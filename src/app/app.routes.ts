import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DefaultTemplateComponent } from './templates/default-template/default-template'
import { SecondaryTemplateComponent } from './templates/secondary-template/secondary-template';
import { HomepageComponent } from './pages/homepage/homepage';
import { AboutComponent } from './pages/about/about';
import { LoginComponent } from './pages/login/login';
import { ProfilComponent } from './pages/profil/profil';
import { HttpTest } from './pages/http-test/http-test';



export const routes: Routes = [
    {
        path: '',
        component: DefaultTemplateComponent,
        children: [
        { path: '', component: HomepageComponent }, // homepage
        { path: 'about', component: AboutComponent } // about
        ]
    },
    {
        path: '',
        component: SecondaryTemplateComponent,
        children: [
        { path: 'login', component: LoginComponent },
        { path: 'profil', component: ProfilComponent }
        ]
    },
    {   
        path: 'http-test',
        component: HttpTest 
    },  // notre composant HTTP

    { path: '**', redirectTo: '' } // redirection si route non trouvée
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
