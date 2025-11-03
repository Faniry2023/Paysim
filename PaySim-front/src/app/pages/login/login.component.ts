import { Component, inject, Signal, signal } from '@angular/core';
import { LogAndSigService } from '../../services/log-and-sig.service';
import { Router } from '@angular/router';
import{FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms'
import {MatFormFieldModule} from '@angular/material/form-field'
import {MatInputModule} from '@angular/material/input'
import {MatButtonModule} from '@angular/material/button'
import {MatIconModule} from '@angular/material/icon'
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner'
import { MatCheckboxModule } from "@angular/material/checkbox";
import { Utilisateur } from '../../models/utilisateur';
import { LoginUtil } from '../../utils/login-util';
import { UtilisateurStore } from '../../store/utilisateur.store';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatProgressSpinnerModule, MatIconModule,MatCheckboxModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private router = inject(Router);
  private formBuilder = inject(FormBuilder);
  store = inject(UtilisateurStore);
  hide = signal(true);
  errorMessage = signal<boolean>(false);
  message!: Signal<string | null>;
  loginFormGroup = this.formBuilder.group({
    'email':['',[Validators.required]],
    'mdp':['',[Validators.required]],
    'souvenir':[false]
  });

  async login(){
    this.errorMessage.set(false);
    if(this.loginFormGroup.valid){
      const loginData: LoginUtil = {
        email: this.loginFormGroup.value.email!,
        mdp: this.loginFormGroup.value.mdp!,
        souvenir: this.loginFormGroup.value.souvenir!
      }

      await this.store.login(loginData);
      
      if(!this.store.isError()){
        this.router.navigate(['home'],
            {replaceUrl:true}
          );
      }else{
        
        this.errorMessage.set(true);
        this.message = this.store.error;
      }
    }
  }
  togglePassword(event:MouseEvent){
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
}
