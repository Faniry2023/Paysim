import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Utilisateur } from '../models/utilisateur';
import { BehaviorSubject, catchError, map, Observable, of, tap, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { LoginUtil } from '../utils/login-util';

@Injectable({
  providedIn: 'root'
})
export class LogAndSigService {
  private httpClient = inject(HttpClient);
  private baseUrl = "https://localhost:7239/";
  utilisateur = signal<Utilisateur | undefined>(undefined);

  login(model:LoginUtil) : Observable<Utilisateur | null | undefined>{
    console.log("on est dans le service");
    return this.httpClient.post<Utilisateur>(this.baseUrl + 'login', model,{withCredentials:true})
    .pipe(
      catchError(this.handleError)
    );
  }
  
  siging(model:Omit<Utilisateur,'id'>) : Observable<Utilisateur | null | undefined>{
    //console.log('nom:' + model.nom + ' // et prenom : ' + model.prenom + ' // et email:' + model.email + ' // et mot de passe:' + model.mdp);
    return this.httpClient.post<Utilisateur>(this.baseUrl + 'siging',model);
  }
  logout():Observable<void>{
    return this.httpClient.post<void>(this.baseUrl + 'logout',{},{withCredentials:true})
    .pipe(catchError(this.handleError));
  }
  getUtilisateur():Observable<Utilisateur | null >{
    return this.httpClient.get<Utilisateur>(this.baseUrl + 'me',{withCredentials:true})
    .pipe(
      catchError(this.handleError)
    )
  }

  delAll(mdp:string):Observable<void>{
    console.log('mdp dans service : ' + mdp);
    return this.httpClient.post<void>(this.baseUrl + 'suppression' ,{mdp},{withCredentials:true})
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
