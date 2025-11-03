import { Component, inject } from '@angular/core';
import { PageStateService } from '../../services/page-state.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinner, MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { ProjetService } from '../../services/projet.service';
import { ProjetUtil } from '../../utils/projet-util';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Projet } from '../../models/projet';
import { ProjetStore } from '../../store/projet.store';
import { PageStore } from '../../store/page.store';

@Component({
  selector: 'app-url',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatProgressSpinner, MatIconModule],
  templateUrl: './url.component.html',
  styleUrl: './url.component.css'
})
export class UrlComponent {
  snackBar = inject(MatSnackBar);
  private fb = inject(FormBuilder);
  store = inject(ProjetStore);
  pageStore = inject(PageStore);
  async ngOnInit() {
    await this.pageStore.checkSession();
  }

  projetFormGoup = this.fb.group({
    'nomProjet':['',[Validators.required]],
    'description':['',[Validators.required]],
    'lien':['',[Validators.required]]
  });

  async register(){
    if(this.projetFormGoup.valid){
      const projet : Projet = {
        id: '',
        nomProjet: this.projetFormGoup.value.nomProjet!,
        description: this.projetFormGoup.value.description!,
        lien: this.projetFormGoup.value.lien!,
        idUtilisateur: '',
        cleApi: ''
      }
      await this.store.create(projet);
      
      if(!this.store.isError()){
        this.pageStore.setPageState('liste');
      }

      // this.projetService.newProjet(projet).subscribe({
      //   next:()=>{
      //     this.isLoading = false;
      //     this.pageState.setActive('liste');
      //   },
      //   error:(err) =>{
      //     this.isLoading = false;
      //     this.snackBar.open('Désolé, ' + err.detail,
      //     'Fermer',{duration:5000}
      //   );
      //   }
      // })
    }
  }
  isFieldValid(name:string){
    const formControl = this.projetFormGoup.get(name);
    return formControl?.invalid && (formControl?.dirty || formControl?.touched)
  }
}
