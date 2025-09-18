import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-top-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-nav.component.html',
  styleUrl: './top-nav.component.css'
})
export class TopNavComponent implements OnInit{

  username: string | null = null;

  constructor(private authService: AuthService,private router: Router) {}

  ngOnInit(): void {
    this.authService.getUsername().subscribe(name => {
      this.username = name;
    });

    // Load if page was refreshed
    this.authService.loadFromStorage();
  }

logout() {
  localStorage.clear();
  sessionStorage.clear();
  this.router.navigate(['/login'], { replaceUrl: true });

  // Prevent back navigation
  history.pushState(null, '', window.location.href);
  window.onpopstate = function () {
    history.go(1);
  };
}
 
goToTicket() {
  this.router.navigate(['/Ticket'], { replaceUrl: true });
}

goToContacts() {
  this.router.navigate(['/Contacts'], { replaceUrl: true });
}
goToCustomers() {
  this.router.navigate(['/Customers'], { replaceUrl: true });
}
goToAnalytics() {
  this.router.navigate(['/Analytics'], { replaceUrl: true });
}
goToProfile() {
  this.router.navigate(['/Profile'], { replaceUrl: true });
}
goToChangePwd() {
  this.router.navigate(['/ChangePwd'], { replaceUrl: true });
}


}


