import { Component, computed, effect, inject, Signal, signal } from '@angular/core';
import { PageStateService } from '../../services/page-state.service';
import { Projet } from '../../models/projet';
import { ProjetService } from '../../services/projet.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { DeconnexionComponent } from '../affirmation/deconnexion/deconnexion.component';
import { filter, switchMap, tap } from 'rxjs';
import { ProjetStore } from '../../store/projet.store';
import { PageStore } from '../../store/page.store';

@Component({
  selector: 'app-liste-url',
  imports: [MatProgressSpinner],
  templateUrl: './liste-url.component.html',
  styleUrl: './liste-url.component.css'
})
export class ListeUrlComponent {
  projets!:Projet[];
  recherche = signal<string>('');
  snackBar = inject(MatSnackBar);
  dialog = inject(MatDialog);
  store = inject(ProjetStore);
  pageStore = inject(PageStore);
  projetss = [];
  constructor() {
    effect(() => {
      const prjts = this.store.projets();
      const filtered = prjts!.filter(prj => prj.nomProjet.toLowerCase().includes(this.recherche().toLowerCase()) ||
        prj.description.toLowerCase().includes(this.recherche().toLowerCase()) ||
        prj.lien.toLowerCase().includes(this.recherche().toLowerCase()));
      this.projets  = filtered;
    });
  }


  async ngOnInit(): Promise<void> {
    await this.pageStore.checkSession();
    await this.store.getAllProject()
    
    // this.allProjet();
  }

  // allProjet(){
  //   this.loading = true;
  //   this.projetService.getAllProjet().subscribe({
  //     next:(data)=>{
  //       this.projets.set(data);
  //       this.loading = false;
  //     },
  //     error:(err) =>{
  //       this.snackBar.open('une erreur survenue : ' + err.detail,
  //         'Fermer',{duration:10000}
  //       );
  //     },
  //   })
  // }

  // projetFilter = computed(() => {
  //   const texte = this.recherche().toLocaleLowerCase();
  //   return this.projets().filter(p =>
  //     p.nomProjet.toLowerCase().includes(texte) ||
  //     p.description.toLowerCase().includes(texte) ||
  //     p.lien.toLowerCase().includes(texte)
  //   );
  // });


  btnOui: boolean = true;
  nomBtn: string = ""
  message: string = "";
  titreAff: string = ""
  supprimer(id: string, titre: string) {
    this.btnOui = true;
    this.nomBtn = "Non";
    this.titreAff = "Suppéssion de " + titre;
    this.message = "Vous êtes sur le point de supprimer le projet" + titre;
    if (id.toUpperCase() === "21E656D6-1336-4516-93CB-08DDF507EE08" && titre === "PaySim-ADMIN") {
      this.btnOui = false;
      this.titreAff = "Suppréssion Impossible"
      this.nomBtn = "Ok"
      this.message = "Impossible de supprimer ce projet car c'est la partie ADMIN du PaySim"
    }
    const dialogRef = this.dialog.open(DeconnexionComponent, {
      data: {
        titre: this.titreAff,
        message: this.message,
        btnFalse: this.nomBtn,
        btnTrue: 'Oui',
        oneBtnFalse: true,
        oneBtnTrue: this.btnOui
      }
    });
    dialogRef.afterClosed().pipe(
      filter(confirmation => confirmation),
      tap(() => {
        this.store.delete(id);
      })
    ).subscribe();
  }

}
