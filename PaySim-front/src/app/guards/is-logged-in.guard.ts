import { CanActivateFn, Router } from '@angular/router';
import { logInGuard } from './log-in.guard';
import { LogAndSigService } from '../services/log-and-sig.service';
import { inject } from '@angular/core';
import { catchError, map, of } from 'rxjs';
import { UtilisateurStore } from '../store/utilisateur.store';

export const isLoggedInGuard: CanActivateFn = async (route, state) => {
  const logSigService = inject(LogAndSigService);
  const router = inject(Router);
  const store = inject(UtilisateurStore);
  /*if(uti === undefined || uti === null){
    return logSigService.getUtilisateur().pipe(
      map(utilisateur =>{
        if(utilisateur != null){
          router.navigate(['home'])
          return false;
        }else{
          return true;
        }
      }),
      catchError((err) => {
        return of(true);
      })
    )
  }
  if(uti === null || uti === undefined){
    return false
  }
 */
await store.getUtilisateurConnecte();
  if(store.isLogged()){
    
    router.navigate(['home']);
    return false;
  }
  return true;
};
