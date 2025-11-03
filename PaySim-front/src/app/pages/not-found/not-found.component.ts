import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PageStore } from '../../store/page.store';

@Component({
  selector: 'app-not-found',
  imports: [],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.css'
})
export class NotFoundComponent {
  private pageStore = inject(PageStore);
  private router = inject(Router);
  async goHome(){
    await this.pageStore.checkSession()
    this.router.navigate(['home']);
  }
}
