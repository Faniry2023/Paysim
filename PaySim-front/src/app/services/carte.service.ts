import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { CarteVisa } from '../models/carte-visa';

@Injectable({
  providedIn: 'root'
})
export class CarteService {
  private httpClient = inject(HttpClient);
  private baseUrl = "https://localhost:7239/";

  getCarte():Observable<CarteVisa>{
    return this.httpClient.get<CarteVisa>(this.baseUrl + 'maCarte',{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  generateCarte():Observable<CarteVisa>{
    return this.httpClient.get<CarteVisa>(this.baseUrl + 'initializeVisa',{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  activeCarte():Observable<CarteVisa>{
    return this.httpClient.get<CarteVisa>(this.baseUrl + 'ActiveCarte',{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  depotVisa(montant: number): Observable<CarteVisa> {
    return this.httpClient.post<CarteVisa>(this.baseUrl + 'DepotVisa', montant, { withCredentials: true })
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
