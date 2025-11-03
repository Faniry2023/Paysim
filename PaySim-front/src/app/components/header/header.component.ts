import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DeconnexionComponent } from '../affirmation/deconnexion/deconnexion.component';
import { filter, switchMap } from 'rxjs';
import { LogAndSigService } from '../../services/log-and-sig.service';
import { Router } from '@angular/router';
import { UtilisateurStore } from '../../store/utilisateur.store';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  private readonly dialog = inject(MatDialog);
  private router = inject(Router);
  private store = inject(UtilisateurStore);

  dxn(){
    const dialogRef = this.dialog.open(DeconnexionComponent,{
      data:{
        titre: 'Déconnexion',
        message: 'Etes vous sûr de vouloir vous déconnecter?',
        btnFalse: 'Non',
        btnTrue: 'Oui',
        oneBtnFalse: true,
        oneBtnTrue: true
      }
    });
   dialogRef.afterClosed().pipe(
      filter(confirmation => confirmation),
      switchMap(async () =>{
        await this.store.logout();
        return this.router.navigate(['login'],
            {replaceUrl:true}
          );
      })
    ).subscribe();
  }
}
