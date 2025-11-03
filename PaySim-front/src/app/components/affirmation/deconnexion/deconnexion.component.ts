import { Component, Inject } from '@angular/core';
import{MAT_DIALOG_DATA, MatDialogActions,MatDialogClose,MatDialogContent,MatDialogTitle} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-deconnexion',
  imports: [MatDialogActions,MatButtonModule,MatDialogClose,MatDialogContent,MatDialogTitle],
  templateUrl: './deconnexion.component.html',
  styleUrl: './deconnexion.component.css'
})
export class DeconnexionComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data:{
    titre : string; 
    message : string, 
    btnFalse:string, 
    btnTrue:string, 
    oneBtnFalse:boolean, 
    oneBtnTrue:boolean}){}
}
