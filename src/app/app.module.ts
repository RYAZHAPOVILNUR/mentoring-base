import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';

@NgModule({
  imports: [  MatDialogModule,
              MatButtonModule,
              MatFormFieldModule,
              MatInputModule,
              FormsModule,
  ],
})

export class AppModule { }
