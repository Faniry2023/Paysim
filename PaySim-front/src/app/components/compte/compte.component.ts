import { Component, inject, model, OnInit, signal, Signal } from '@angular/core';
import { LogAndSigService } from '../../services/log-and-sig.service';
import { PageStateService } from '../../services/page-state.service';
import { MatDialog } from '@angular/material/dialog';
import { DeconnexionComponent } from '../affirmation/deconnexion/deconnexion.component';
import { filter, switchMap, tap } from 'rxjs';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { BoiteDialogComponent } from '../affirmation/boite-dialog/boite-dialog.component';
import { Utilisateur } from '../../models/utilisateur';
import { UtilisateurStore } from '../../store/utilisateur.store';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-compte',
  imports: [MatProgressSpinner],
  templateUrl: './compte.component.html',
  styleUrl: './compte.component.css'
})
export class CompteComponent implements OnInit{
  readonly mdp = model('');
  dialog = inject(MatDialog);
  router = inject(Router);
  snackBar = inject(MatSnackBar);
  lastAlert = false;
  isloadin = false;
  utilisateur!:Signal<Utilisateur | null>;
  store = inject(UtilisateurStore);
  toastr = inject(ToastrService);
  ngOnInit(): void {
    this.utilisateur = this.store.utilisateur;
    this.store.page();
    // this.pageState.checkSession().subscribe();
  }
  openDialgDelte():void{
    const dialogRef = this.dialog.open(BoiteDialogComponent,{
      data:{mdp:this.mdp()},
    });
    dialogRef.afterClosed().subscribe(async result =>{
      if(result !== undefined){
        await this.store.dellAll(result);
        if(!this.store.isError()){
          this.router.navigate(['/login']);
          this.snackBar.open('Suppréssion éfféctuer',
              'Fermer',{duration:10000}
            );
        }else{
          this.snackBar.open('Erreur de suppréssion : ' + this.store.error(),
              'Fermer',{duration:10000}
            );
        }
        // console.log('dans components le mdp : ' + this.mdp());
        // this.isloadin = true;
        // this.logAndSig.delAll(result).subscribe({
        //   next:(err) => {
        //     this.snackBar.open('Suppréssion éfféctuer',
        //       'Fermer',{duration:10000}
        //     );
        //     this.isloadin = false;
        //     return this.router.navigate(['login']);
        //   },
        //   error:(err) =>{
        //     this.snackBar.open('Erreur de suppréssion : ' + err.detail,
        //       'Fermer',{duration:10000}
        //     );
        //     this.isloadin = false;
        //   }
        // });
      }
    });
  }
  supprimerBtn(){
    const dialogRef = this.dialog.open(DeconnexionComponent,{
      data:{
        titre:"Supprimer définitivement mon compte",
        message:"Etes vous vraiment sûr de supprimer votre compte?",
        btnFalse: "Non",
        btnTrue: 'Oui',
        oneBtnFalse: true,
        oneBtnTrue: true
      }
    });
    dialogRef.afterClosed().pipe(
      filter(confirmation => confirmation),
      tap(() => {
        this.lastAlert = true;
      })
    ).subscribe();
  }

}
