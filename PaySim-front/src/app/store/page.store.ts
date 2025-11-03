import { InjectSetupWrapper } from "@angular/core/testing";
import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { LogAndSigService } from "../services/log-and-sig.service";
import { inject } from "@angular/core";
import { ToastrService } from "ngx-toastr";
import { Router } from "@angular/router";
import { UtilisateurStore } from "./utilisateur.store";
import { MatSnackBar } from "@angular/material/snack-bar";

export interface PageState {
    page:'compte'|'visa'|'num'|'url'|'liste'|'doc';
    loading:boolean
}

const initialState: PageState = {
    page: "compte",
    loading: false
}

export const PageStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(LogAndSigService),
        toastr = inject(ToastrService),
        router = inject(Router),
        utilisateurStore = inject(UtilisateurStore),
        snackBar = inject(MatSnackBar)
    ) => ({
        async setPageState(page:'compte'|'visa'|'num'|'url'|'liste'|'doc') {
            patchState(store, { page: page});
            localStorage.setItem('page',page)
        },
        async checkSession(){
            patchState(store, { loading: true});
            await utilisateurStore.getUtilisateurConnecte();
            if(utilisateurStore.utilisateur() == null){
                await utilisateurStore.logout();
                patchState(store, { loading: false});
                router.navigate(['/login']);
                snackBar.open('Votre session est expiré, veillez vous se connecter à nouveau',
                    'Fermer',{duration:5000}
                );
            }
            else{
                patchState(store, { loading: false});
            }
        }
        
    }))
)