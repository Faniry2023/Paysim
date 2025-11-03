import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { Projet } from "../models/projet";
import { inject } from "@angular/core";
import { ProjetService } from "../services/projet.service";
import { ToastrService } from "ngx-toastr";
import { firstValueFrom } from "rxjs";

export interface ProjetState {
    projet: Projet | null;
    projets:Projet[] | null;
    isError:boolean
    error: string | null;
    loading: boolean;
}

const initialState: ProjetState = {
    projet: null,
    projets: [] as Projet[],
    isError: false,
    error: null,
    loading: false
}

export const ProjetStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(ProjetService),
        toastr = inject(ToastrService)
    ) => ({
        async getAllProject() {
            patchState(store, { loading: true, isError:false});
            try {
                const projets = await firstValueFrom(service.getAllProjet());
                patchState(store, { projets: projets ?? null, loading: false ,isError:false});
            } catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false, isError:true });
                toastr.error("Récupération des projets",msgError.title, msgError);
            }
        },
        async create(projet:Projet) {
            patchState(store, { loading: true, isError:false});
            try {
               
                const newProjet = await firstValueFrom(service.newProjet(projet));
                
                patchState(store, { projets: [newProjet,...(store.projets() ?? [])], loading: false ,isError:false});
                toastr.success("Votre projet a été enregistré avec succès","Enregistrment");
            } catch (err: any) {
            
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false, isError:true });
                toastr.error(msgError,"Erreur d'enregistrement du projet");
            }
        },
        async delete(id:string) {
            patchState(store, { loading: true, isError:false});
            try {
                await firstValueFrom(service.suppression(id));
                patchState(store, { 
                    projets: store.projets()?.filter(p => p.id !== id), 
                    loading: false ,isError:false});
                    toastr.success("Projet supprimer avec succes","Suppression du projet");
            } catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false, isError:true });
                toastr.error(msgError, "Suppression du projet");
            }
        },
        
    }))
)