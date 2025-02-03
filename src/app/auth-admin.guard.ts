import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { UserService } from './user.service';

export const authAdminGuard: CanMatchFn = () => {
  const userService = inject(UserService);
  const router = inject(Router);

  if (userService.isAdmin) {
    return true;
  } else {
    return false
  }
};
