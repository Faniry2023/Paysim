import { Component, inject, OnInit, Signal, signal } from '@angular/core';
import { CarteVisa } from '../../models/carte-visa';
import { CarteService } from '../../services/carte.service';
import { PageStateService } from '../../services/page-state.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { interval } from 'rxjs';
import { CarteStore } from '../../store/carte.store';
import { PageStore } from '../../store/page.store';

@Component({
  selector: 'app-visa',
  imports: [MatProgressSpinner],
  templateUrl: './visa.component.html',
  styleUrl: './visa.component.css'
})
export class VisaComponent implements OnInit{
  // carte?:CarteVisa;
  carte!:Signal<CarteVisa | null>;
  errorMessage?:string;
  snackBar = inject(MatSnackBar);
  montant = signal(0);
  initial = 0;
  store = inject(CarteStore);
  pageStore = inject(PageStore);
  isLoading = signal(true);
  async ngOnInit(){
    
    await this.pageStore.checkSession();
    await this.store.getCarte();
    this.refreshCart();
    // this.carteService.getCarte().subscribe({
    //   next:(data) =>{
    //     this.carte = data;
    //     this.montant.set(this.carte.montant);
    //   },
    //   error:(err) =>{
    //     this.errorMessage = "Impossible de récuperer la carte";
    //   }
    // })
  }
  refreshCart(){
    this.carte = this.store.carte;
    this.montant.set(this.carte()?.montant!);
  }
  async reactiveCarte(){
      await this.store.activeCarte();
      this.refreshCart();

    // this.pageState.checkSession().subscribe();
    // this.carteService.activeCarte().subscribe({
    //   next:(data) =>{
    //     //this.carte = data;
    //   },
    //   error:(err) =>{
    //     this.errorMessage = "Impossible de récuperer la carte";
    //   }
    // })
  }

  async depot(montantInput:string){
    await this.pageStore.checkSession();
    await this.store.depot(Number(montantInput));
    this.montant.set(Number(montantInput) + this.montant());
    
    
    // this.carteService.depotVisa(Number(montantInput)).subscribe({
    //   next:(data)=>{
    //     //this.carte = data;
    //     this.pageState.setActive("visa");
    //   },
    //   error:(err) => {
    //     this.snackBar.open('Depot réfusé : ' + err.detail,
    //       'Fermer',{duration:20000}
    //     );
    //   }
    // })
  }
}
