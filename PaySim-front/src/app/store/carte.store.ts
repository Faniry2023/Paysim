import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { CarteVisa } from "../models/carte-visa";
import { inject } from "@angular/core";
import { CarteService } from "../services/carte.service";
import { ToastrService } from "ngx-toastr";
import { firstValueFrom } from "rxjs";

export interface CarteState {
    carte: CarteVisa | null;
    isError:boolean
    error: string | null;
    loading: boolean;
}

const initialState: CarteState = {
    error: null,
    loading: false,
    isError: false,
    carte: null
}

export const CarteStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(CarteService),
        toastr = inject(ToastrService)
    ) => ({
        async getCarte() {
            patchState(store, { loading: true});
            try {
                const carte = await firstValueFrom(service.getCarte());
                patchState(store, { carte: carte ?? null, loading: false ,isError:false});
            } catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false, isError:true });
                toastr.error("Récupération du carte",msgError.title, msgError);
            }
        },
        async generateCarte() {
            patchState(store, { loading: true});
            try {
                const carte = await firstValueFrom(service.generateCarte());
                patchState(store, { carte: carte ?? null, loading: false ,isError:false});
            } catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false, isError:true });
                toastr.error("Création du carte annuler",msgError.title, msgError);
            }
        },
        async activeCarte() {
            patchState(store, { loading: true});
            try {
                const carte = await firstValueFrom(service.activeCarte());
                patchState(store, { carte: carte ?? null, loading: false ,isError:false});
            } catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false, isError:true });
                toastr.error("Activation réfusé",msgError.title, msgError);
            }
        },
        async depot(montant:number) {
            try {
                const carte = await firstValueFrom(service.depotVisa(montant));
                patchState(store, { carte: carte ?? null, loading: false ,isError:false});
            } catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false, isError:true });
                toastr.error("Erreur de depôt",msgError.title, msgError);
            }
        },
        
    }))
)