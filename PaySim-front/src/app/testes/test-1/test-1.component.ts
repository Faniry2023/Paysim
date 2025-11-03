import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators ,ReactiveFormsModule} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
@Component({
  selector: 'app-test-1',
  imports: [ReactiveFormsModule,MatFormFieldModule,MatInputModule],
  templateUrl: './test-1.component.html',
  styleUrl: './test-1.component.css'
})
export class Test1Component {
form: FormGroup;
  passwordMatch: boolean = true;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      mdp: ['', [Validators.required]],
      confirmMdp: ['', [Validators.required]]
    });

    // Vérifier correspondance mot de passe
    this.form.get('confirmMdp')?.valueChanges.subscribe(value => {
      this.passwordMatch = value === this.form.get('mdp')?.value;
    });

    this.form.get('mdp')?.valueChanges.subscribe(() => {
      const confirm = this.form.get('confirmMdp')?.value;
      this.passwordMatch = confirm === this.form.get('mdp')?.value;
    });
  }

  get password() {
    return this.form.get('mdp')?.value || '';
  }

  // Validation mot de passe
  get hasLength() {
    return this.password.length >= 10;
  }

  get hasUpperLower() {
    return /[a-z]/.test(this.password) && /[A-Z]/.test(this.password);
  }

  get hasNumber() {
    return /\d/.test(this.password);
  }

  onSubmit() {
    if (this.form.valid && this.passwordMatch) {
      console.log('Formulaire soumis', this.form.value);
    }
  }
}
