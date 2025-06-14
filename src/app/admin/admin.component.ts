import { Component, Injectable } from '@angular/core';
import { RouterOutlet, } from "@angular/router";
import {AsyncPipe, NgForOf, NgIf} from "@angular/common";

@Injectable({providedIn: 'root'})

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    RouterOutlet,
    AsyncPipe,
    NgIf,
    NgForOf
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})



export class AdminComponent {

}
