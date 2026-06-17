import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const guestGuard: CanActivateFn = (route, state) => {
  const Auth = inject(AuthService);
  const router = inject(Router);

  if (Auth.isLoggedIn()) {
    router.navigate(['/profile']);
    return false;
  }

  return true;
};
