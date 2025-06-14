import { CanActivateFn } from '@angular/router';
import { UserService } from "./user.service";
import { inject } from "@angular/core";
import { Router } from '@angular/router';

export const AuthGuard: CanActivateFn = () => {
  const userService:UserService = inject(UserService);
  const router:Router = inject(Router)
  return userService.isAdmin
    ? true
    : router.createUrlTree(['/']);
};
