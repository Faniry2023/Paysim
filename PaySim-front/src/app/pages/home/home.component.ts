import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { VisaComponent } from '../../components/visa/visa.component';
import { NewComponent } from '../../components/new/new.component';
import { PhoneComponent } from '../../components/phone/phone.component';
import { UrlComponent } from '../../components/url/url.component';
import { ListeUrlComponent } from '../../components/liste-url/liste-url.component';
import { UpdateUrlComponent } from '../../components/update-url/update-url.component';
import { CompteComponent } from '../../components/compte/compte.component';
import { NgClass } from "@angular/common";
import { LogAndSigService } from '../../services/log-and-sig.service';
import { NewPhoneComponent } from '../../components/new-phone/new-phone.component';
import { Utilisateur } from '../../models/utilisateur';
import { PageStateService } from '../../services/page-state.service';
import { DocumentationComponent } from '../../components/documentation/documentation.component';
import { UtilisateurStore } from '../../store/utilisateur.store';
import { PageStore } from '../../store/page.store';

@Component({
  selector: 'app-home',
  imports: [HeaderComponent, VisaComponent, NewComponent, PhoneComponent, UrlComponent,CompteComponent, NewPhoneComponent, ListeUrlComponent,DocumentationComponent,NgClass],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
    logAndSigService = inject(LogAndSigService);
    utilisateur?:Utilisateur | null | undefined;
    pageStore = inject(PageStore);
    store = inject(UtilisateurStore);
    page = signal<'compte'|'visa'|'num'|'url'|'liste'|'doc'>('compte');
   
  async ngOnInit(): Promise<void> {
    this.store.getUtilisateurConnecte();
    const _uti = this.store.utilisateur();
    this.utilisateur = _uti;
    this.refreshUtilisateur();
    await this.pageStore.checkSession()
    switch(localStorage.getItem('page')){
      case 'visa':
        this.page.set('visa');
        break;
      case 'num' :
        this.page.set('num');
        break;
      case 'url' :
        this.page.set('url');
        break;
      case 'liste' :
        this.page.set('liste');
        break;
      case 'doc' :
        this.page.set('doc');
        break;
      default:
        this.page.set('compte');
    }
    this.pageStore.setPageState(this.page()); 
    
  }

  refreshUtilisateur(){
  this.logAndSigService.getUtilisateur().subscribe({
      next:(data) =>{
        this.utilisateur = data;
      },
      error:(err) =>{
        console.log("Impossible de récuperer la carte// raison : " + err);
      }
    })
  }



  //Ce code est un autre méthode pour le menu
  /*
  pageClick(namePage:string){
    this.refreshUtilisateur();
    this.reinitialisePage();
    switch(namePage){
      case 'compte':
        this.compte.set(true);
        break;
      case 'visa':
        this.visa.set(true);
        break;
      case 'num':
        this.phone.set(true);
        break;
      case 'url':
        this.url.set(true);
        break;
      case 'liste':
        this.liste.set(true);
        break;
      default:
        this.compte.set(true);
        break;
    }
  }*/

  onCarteGenere(){
    this.refreshUtilisateur();
  } 

  /*
  ceci est fait si le emit a un donner 
  onCarteGenere(carte:string){

  }*/
}
