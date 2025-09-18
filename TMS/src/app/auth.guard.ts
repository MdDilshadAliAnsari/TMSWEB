import { Injectable } from '@angular/core';
import { CanActivate, Router,ActivatedRouteSnapshot,  RouterStateSnapshot, } from '@angular/router';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('token');
    if (!token || this.isTokenExpired(token)) {
      localStorage.removeItem('token');
      this.router.navigate(['/login'], { replaceUrl: true });
      return false;
    }
    return true;
  }
 
  isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiry = payload.exp; 
      const now = Math.floor(new Date().getTime() / 1000); 
      return now >= expiry;
    } catch (e) {
      return true; // if token can't be parsed, consider it expired
    }
  }
   
}
