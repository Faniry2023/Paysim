import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, map, Observable, of, tap } from 'rxjs';
import{MatSnackBar} from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class PageStateService {
  private httpClient = inject(HttpClient);
  private baseUrl = "https://localhost:7239/";
  private router = inject(Router);
  snackBar = inject(MatSnackBar)


//   checkSession(): Observable<void> {
//   return this.httpClient.get<void>(this.baseUrl + 'me', { withCredentials: true }).pipe(
//     tap(() => {}),
//     map(() => void 0), // retourne void pour ne rien exposer
//     catchError((err) => {
//       if (err.status === 401) { // session expirée
//         this.router.navigate(['login']);
//         this.snackBar.open('Votre session est expiré, veillez vous se connecter à nouveau',
//           'Fermer',{duration:5000}
//         );
//       }
//       return of(void 0); // retourne void même en cas d'erreur pour compléter l'Observable
//     })
//   );
// }
}
