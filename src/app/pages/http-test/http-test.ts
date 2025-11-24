import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-http-test',
  standalone: true,
  imports: [HttpClientModule,JsonPipe],
  templateUrl: './http-test.html',
  styleUrls: ['./http-test.scss']
})
export class HttpTest implements OnInit {
  autoData: any;      // Résultat de la requête au chargement
  launchData: any;    // Résultat de la requête au clic

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Requête HTTP automatique au chargement
    this.http.get('https://fakestoreapi.com/products/1').subscribe({
      next: (res) => this.autoData = res,
      error: (err) => console.error(err)
    });
  }

  launchRequest() {
    // Requête HTTP au clic du bouton
    this.http.get('https://api.agify.io?name=michael').subscribe({
      next: (res) => this.launchData = res,
      error: (err) => console.error(err)
    });
  }
}
