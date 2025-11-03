import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LogAndSigService } from '../services/log-and-sig.service';
import { catchError, map, of } from 'rxjs';
import { UtilisateurStore } from '../store/utilisateur.store';

export const logInGuard: CanActivateFn = async (route, state) => {
  const logSigService = inject(LogAndSigService);
  const router = inject(Router);
  const store = inject(UtilisateurStore);
  /*if(uti === undefined){
    console.log('dans guard')
    return logSigService.getUtilisateur().pipe(
      map(utilisateur =>{
        if(utilisateur != null){
          console.log('user non null')
          logSigService.isLogged.set(true);
          return true;
        }else{
          console.log('user null, on devrait aller a login')
          router.navigate(['/login']);
          logSigService.isLogged.set(false);
          return false;
        }
      }),
      catchError((err) => {
        console.log('erreur ')
        logSigService.utilisateur.set(null);
        router.navigate(['/login']);
        
        return of(false);
      })
    )
  }
  if(uti  === null){
    console.log('user null dans guard')
    logSigService.isLogged.set(false);
    router.navigate(['login']);
    return false;
  }*/
 await store.getUtilisateurConnecte();
  if(!store.isLogged()){
    router.navigate(['login']);
    return false;
  }
  return true;
};
