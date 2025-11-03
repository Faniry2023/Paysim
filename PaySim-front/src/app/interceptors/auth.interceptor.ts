import { HttpClient, HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { LogAndSigService } from '../services/log-and-sig.service';
import { catchError, EMPTY, from, Observable, of, switchMap, tap, throwError } from 'rxjs';
import { UtilisateurStore } from '../store/utilisateur.store';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>,
  next: HttpHandlerFn
): Observable<HttpEvent<any>> => {
  
  console.log('%c[Interceptor]', 'color: lime', req.url);
  const auth = inject(LogAndSigService);
  const router = inject(Router);
  const store = inject(UtilisateurStore);
  // 1) Ne pas intercepter ces endpoints
  //const ignored = ['/login', '/siging', '/register', '/me'];
  // Ignore exact /me endpoint (même avec baseUrl)
if (req.url.match(/\/(login|siging|register|me)$/)) {

  return next(req);
}
  // if (ignored.some(u => req.url.includes(u))) {
  //   return next(req);
  // }
  /*
  //######################""COMENCE""################################
  const current = auth.utilisateur();


  // 2) Si jamais vérifié (undefined) → on vérifie UNE FOIS via /me
  if (current === undefined) {
    return auth.getUtilisateur().pipe(
      switchMap(u => {
        if (u === null) {
          router.navigate(['/login']);
          return EMPTY; // annule la requête courante proprement
        }
        return next(req); // utilisateur connu → continuer
      })
    );
  }


  // 3) Déjà vérifié et non connecté → rediriger et annuler
  if (current === null) {
    router.navigate(['/login']);
    return EMPTY;
  }*/

  //##############################"" FIN  ""##############################

  //######################""COMENCE""################################
  // Si déjà connecté → continuer directement
  
  if (store.utilisateur()) {
    return next(req);
  }


  return from(store.getUtilisateurConnecte()).pipe(
    switchMap(() => {
      if(store.utilisateur()){
        
        // OK, utilisateur connecté → continuer
        return next(req);
      }else{
        router.navigate(['/login']);
        return EMPTY;
      }
    }),catchError(() =>{
      router.navigate(['/login']);
      return EMPTY;
    })
  )

  //##############################"" FIN  ""##############################
 
};