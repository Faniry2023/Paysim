import { inject, Signal } from "@angular/core";
import { Utilisateur } from "../models/utilisateur";
import { patchState, signalStore, withComputed, withMethods, withState } from "@ngrx/signals";
import { LogAndSigService } from "../services/log-and-sig.service";
import { ToastrService } from 'ngx-toastr';
import { firstValueFrom } from "rxjs";
import { LoginUtil } from "../utils/login-util";

export interface UtilisateurState {
    utilisateur: Utilisateur | null;
    isError:boolean
    error: string | null;
    loading: boolean;
    isLogged:boolean;
    page:'compte'|'visa'|'num'|'url'|'liste'|'doc';
}

const initialState: UtilisateurState = {
    utilisateur: null,
    error: null,
    loading: false,
    isError: false,
    isLogged: false,
    page: "visa",
}

export const UtilisateurStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(LogAndSigService),
        toastr = inject(ToastrService),
    ) => ({
        async getUtilisateurConnecte() {
            patchState(store, { loading: true, error: null ,isError:false});
            try {
                const utilisateur = await firstValueFrom(service.getUtilisateur());
                patchState(store, { utilisateur: utilisateur ?? null, loading: false ,isLogged:true});
            } catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false, isError:true,isLogged:false, utilisateur:null});
                
            }
        },

        async login(payload: LoginUtil) {
            patchState(store, { loading: true, error: null ,utilisateur:null,isError:false});
            try {
                const utilisateur = await firstValueFrom(service.login(payload));
                patchState(store, { utilisateur: utilisateur, loading: false,isLogged:true });
            }catch (err: any) {
                
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false ,isError:true});
                
            }
        },

        async siging(payload: Omit<Utilisateur, 'id'>){
            patchState(store, { loading: true, error: null ,utilisateur:null,isError:false});
            try {
                await firstValueFrom(service.siging(payload));
                patchState(store, { loading: false });
            }catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false,isError:true });
            }
        },

        async dellAll(mdp:string){
            patchState(store,{loading:true,error:null,isError:false});
            try{
                await firstValueFrom(service.delAll(mdp));
                await firstValueFrom(service.logout());
                patchState(store,{utilisateur:null,loading:false});
            }catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false ,isError:true});
            }
        },
        async logout(){
            patchState(store,{loading:true,error:null,isError:false,isLogged:false});
            try{
                await firstValueFrom(service.logout());
                patchState(store,{utilisateur:null,loading:false});
            }catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false ,isError:true, utilisateur:null});
            }
        }
        
    }))
)