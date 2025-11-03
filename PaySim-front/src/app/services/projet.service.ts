import { inject, Injectable, signal } from '@angular/core';
import { Projet } from '../models/projet';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ProjetUtil } from '../utils/projet-util';
import { catchError, Observable, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjetService {
  private httpClient = inject(HttpClient);
  private baseUrl = "https://localhost:7239/";
  
  getAllProjet():Observable<Projet[]>{
    return this.httpClient.get<Projet[]>(this.baseUrl + 'GetAllProjet',{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  newProjet(model:Omit<Projet, 'id'|'idUtilisateur' |'cleApi' > | Projet) : Observable<Projet>{
    return this.httpClient.post<Projet>(this.baseUrl + 'addProjet',model,{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  suppression(id:string):Observable<void>{
    return this.httpClient.delete<void>(this.baseUrl + 'deleteProjet/' + id, {withCredentials : true})
    .pipe(catchError(this.handleError));
  }
  private handleError(error: HttpErrorResponse) {
        if (error.error?.title && error.error?.detail) {
          // Erreur ProblemDetails (provenant de .NET 8)
          return throwError(() => ({
            status: error.status,
            title: error.error.title,
            detail: error.error.detail
          }));
        }
        // Erreur générique
        return throwError(() => ({
          status: error.status,
          title: "Erreur inconnue",
          detail: "Une erreur inattendue est survenue."
        }));
      }
}
