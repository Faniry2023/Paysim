import { Component, inject } from '@angular/core';
import { LogAndSigService } from '../../services/log-and-sig.service';
import { PageStateService } from '../../services/page-state.service';
import { PageStore } from '../../store/page.store';
import { UtilisateurStore } from '../../store/utilisateur.store';

@Component({
  selector: 'app-new-phone',
  imports: [],
  templateUrl: './new-phone.component.html',
  styleUrl: './new-phone.component.css'
})
export class NewPhoneComponent {
  pageStore = inject(PageStore);
  utilisateurStore = inject(UtilisateurStore);
  async ngOnInit(): Promise<void> {
    await this.pageStore.checkSession();
  }
}
