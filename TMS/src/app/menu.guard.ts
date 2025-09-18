import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot,  Router, ActivatedRoute } from '@angular/router';
 

@Injectable({
  providedIn: 'root'
})
export class MenuGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    // Get menus from localStorage (or API / AuthService)
    const menus = JSON.parse(localStorage.getItem('menus') || '[]'); 
    // Route path user is trying to access
    const requestedRoute = route.routeConfig?.path;

    if (requestedRoute && menus.includes(requestedRoute)) {
      return true; // ✅ allowed
    } else {
      this.router.navigate(['/unauthorized']); // 🚫 redirect
      return false;
    }
  }
}
