import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { HeaderComponent } from '../app/shared/header/header';
import { FooterComponent } from '../app/shared/footer/footer';
import { HomepageComponent } from './pages/homepage/homepage';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,HeaderComponent,FooterComponent,LoginComponent,HomepageComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('cc1');
}
