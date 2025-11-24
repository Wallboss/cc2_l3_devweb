import { Component } from '@angular/core';
import { ToggleService } from '../../services/toggle';
@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss',
})

export class HomepageComponent {
  constructor(private toggleService: ToggleService) {}

  plop() {
    this.toggleService.toggle();
  }
}
