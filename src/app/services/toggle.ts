import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'  // permet d'injecter le service partout dans l'application
})
export class ToggleService {

  // BehaviorSubject pour stocker l'état actuel du toggle (false = initial)
  private toggleSubject = new BehaviorSubject<boolean>(false);

  // Observable que les composants peuvent s'abonner pour écouter les changements
  toggle$ = this.toggleSubject.asObservable();

  constructor() {}

  // Méthode pour inverser l'état
  toggle() {
    this.toggleSubject.next(!this.toggleSubject.value);
  }
}
