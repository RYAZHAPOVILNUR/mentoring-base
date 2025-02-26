import { NgFor,NgIf } from "@angular/common";
import { isNgTemplate } from '@angular/compiler';
import { HttpClient } from "@angular/common/http";
import { Component, inject, Injectable, InjectionToken } from "@angular/core";
import { UsersApiService } from "../users-api.service";
import { UserCardComponent } from "./user-card/user-card.component";


// const conResponse = (response: unknown) =>

@Component ({
    selector: 'app-users-list',
    templateUrl: './users-list.component.html',
    styleUrl: './users-list.component.scss',
    standalone: true,
    imports: [NgFor, UserCardComponent]
})


export class UsersListComponent {
    readonly usersApiService = inject(UsersApiService);
    users: User[] = [];

    constructor(){
        this.usersApiService.getUsers().subscribe(
            (response: any) => {
                this.users = response;
                console.log(this.users)
            }
        )
            
    
        
    }

    deleteUser (id: number) {
        this.users = this.users.filter(
            // @ts-ignore
            user => user.id !== id
        )
      }

}

export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        }
    }
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string
    }
}