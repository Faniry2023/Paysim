import { Component, inject } from '@angular/core';
import { PageStateService } from '../../services/page-state.service';
import { PageStore } from '../../store/page.store';

@Component({
  selector: 'app-update-url',
  imports: [],
  templateUrl: './update-url.component.html',
  styleUrl: './update-url.component.css'
})
export class UpdateUrlComponent {
  pageStore = inject(PageStore)
  async ngOnInit(): Promise<void> {
    await this.pageStore.checkSession();
  }
}
