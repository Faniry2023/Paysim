import { Component, inject, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Mdp } from '../../../utils/mdp';

@Component({
  selector: 'app-boite-dialog',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButtonModule
  ],
  templateUrl: './boite-dialog.component.html',
  styleUrl: './boite-dialog.component.css'
})
export class BoiteDialogComponent {
  readonly dialogRef = inject(MatDialogRef<BoiteDialogComponent>);
  readonly data = inject<Mdp>(MAT_DIALOG_DATA);
  mdp : string = this.data.mdp;
  onNoClick():void{
    this.dialogRef.close();
  }
}
