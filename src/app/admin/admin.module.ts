import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminComponent } from './admin.component';
import { SessionAddUserComponent } from './session-add-user/session-add-user.component';
import { FormsModule } from '@angular/forms';
import { LoginButtonComponent } from './login-button/login-button.component';
import { HighlightInputDirective } from '../highlight-input.directive';



@NgModule({
  declarations: [

    SessionAddUserComponent,
    LoginButtonComponent,
    HighlightInputDirective
    
  ],
  imports: [
    CommonModule,
    FormsModule
  ]
})
export class AdminModule { }
