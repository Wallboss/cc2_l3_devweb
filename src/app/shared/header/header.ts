import { Component } from '@angular/core';
import { ToggleService } from '../../services/toggle';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})

export class HeaderComponent {
  isToggled = false;

  constructor(private toggleService: ToggleService) {
    this.toggleService.toggle$.subscribe(val => this.isToggled = val);
  }
}
