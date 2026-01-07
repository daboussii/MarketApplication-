import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-session-add-user',
  templateUrl: './session-add-user.component.html',
  styleUrls: ['./session-add-user.component.css']
})
export class SessionAddUserComponent {
  constructor(private authService: AuthService , private router: Router) {}
  onSubmit(form: any) {
    if (form.valid) {
      console.log('Formulaire soumis avec succès', form.value);

      // Met à jour l'état de connexion
      this.authService.login();

      // Redirection vers l'interface 'products'
      this.router.navigate(['/products']);
    } else {
      console.log('Formulaire invalide');
    }
  }

}