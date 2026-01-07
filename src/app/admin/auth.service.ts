import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // État de connexion initialisé à "false"
  private isLoggedIn = new BehaviorSubject<boolean>(false);

  // Observable pour suivre l'état de connexion
  isLoggedIn$ = this.isLoggedIn.asObservable();

  // Méthode pour se connecter
  login() {
    this.isLoggedIn.next(true);
  }

  // Méthode pour se déconnecter
  logout() {
    this.isLoggedIn.next(false);
  }
}
