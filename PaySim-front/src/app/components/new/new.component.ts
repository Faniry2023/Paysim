import { Component, EventEmitter, inject, OnInit, Output, signal } from '@angular/core';
import { LogAndSigService } from '../../services/log-and-sig.service';
import { CarteService } from '../../services/carte.service';
import { CarteVisa } from '../../models/carte-visa';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { HomeComponent } from '../../pages/home/home.component';
import { PageStateService } from '../../services/page-state.service';
import { Utilisateur } from '../../models/utilisateur';
import { Router } from '@angular/router';
import { PageStore } from '../../store/page.store';
import { UtilisateurStore } from '../../store/utilisateur.store';
import { CarteStore } from '../../store/carte.store';

@Component({
  selector: 'app-new',
  imports: [MatProgressSpinner],
  templateUrl: './new.component.html',
  styleUrl: './new.component.css'
})
export class NewComponent implements OnInit{
  pageStore = inject(PageStore);
  carte?:CarteVisa | null;
  router = inject(Router);
  utilisateur?:Utilisateur|null;
  utilisateurStore = inject(UtilisateurStore);
  carteStore = inject(CarteStore);
  async ngOnInit() {
    await this.pageStore.checkSession();
  }
  //ceci est fait pour que le composant home ecoute qu'il y a un generation de carte, comme ca il recupere le nouveau données de carte
  @Output() carteGenere = new EventEmitter<any>();



  async generateCarte(){

    await this.carteStore.generateCarte();
    this.carte = this.carteStore.carte();

    // this.isLoading.set(true);
    // this.carteService.generateCarte().subscribe({
    //   next:(data) =>{
    //     this.carte = data;
    //     //le code dessous est fait si on va envoyer des donner vers le composant qui le consomme
    //     //this.carteGenere.emit(data);
        
    //     //ceci est fait si seulement on veut juste faire écouter un evénement
    //     this.carteGenere.emit();

    //     //ceci est fait pour assurer qu'il va rester sur le même menu 

    //     this.isLoading.set(false);
    //   },
    //   error:(err) =>{
    //     this.isLoading.set(false);
    //     this.errorMessage = "Impossible de récuperer la carte";
    //   }
    // })
  }
}
