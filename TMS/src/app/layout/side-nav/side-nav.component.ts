import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { MenuItem } from '../../model/MenuItem';
import { Router } from '@angular/router';
 
 
@Component({
  selector: 'app-side-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css']
})
export class SideNavComponent {
  isOpen            = false;
  menuList: MenuItem[] = [];
  userRole          ='';
  constructor(private http: HttpClient,private authService: AuthService,private router: Router) {}
   
  ngOnInit(): void {
    const role = localStorage.getItem('userRole');
    this.userRole = role ? role : '';
    this.loadMenu();
  }
  loadMenu(): void {   
    if (!this.userRole) {
      console.warn('User role is undefined. Cannot load menu.');
      return;
    } 
    this.authService.GetPopulateMenu(this.userRole).subscribe({ 
      next: (res) => { 
        this.menuList = res.result.menuList;

        const allMenuNames = extractMenuNames(this.menuList);
        
        localStorage.setItem('menus', JSON.stringify(allMenuNames));
      },
      error: (err) => {
        console.error('Failed to load menu:', err); 
      }
    });
  } 

  toggle() {
    this.isOpen = !this.isOpen;
  }

  close() {
    this.isOpen = false;
  }
 
  goToHQ() {
    this.router.navigate(['/HQ'], { replaceUrl: true });
  }    
  goToTeamfeeds() {
    this.router.navigate(['/Teamfeeds'], { replaceUrl: true });
  }
  goToticekt() {
    this.router.navigate(['/Ticekt'], { replaceUrl: true });
  }  
  goToagentqueue() {
    this.router.navigate(['/Agentqueue'], { replaceUrl: true });
  } 
  goToTeamqueue() {
    this.router.navigate(['/Teamqueue'], { replaceUrl: true });
  }
  goToCustomer() {
    this.router.navigate(['/Customer'], { replaceUrl: true });
  }
  goToDeveloper() {
    this.router.navigate(['/Developer'], { replaceUrl: true });
  }
  goTouser() {
    this.router.navigate(['/user'], { replaceUrl: true });
  }
  goToRole() {
    this.router.navigate(['/Role'], { replaceUrl: true });
  }
  goToMasterPriority() {
    this.router.navigate(['/MasterPriority'], { replaceUrl: true });
  }
  goToTaskstatus() {
    this.router.navigate(['/Taskstatus'], { replaceUrl: true });
  }
  goToTaskcategory() {
    this.router.navigate(['/Taskcategory'], { replaceUrl: true });
  }
  goToProject() {
    this.router.navigate(['/Project'], { replaceUrl: true });
  } 
  goToAllticket() {
    this.router.navigate(['/Allticket'], { replaceUrl: true });
  }
  goToAssignTicket() {
    this.router.navigate(['/AssignTicket'], { replaceUrl: true });
  }
  goToCommentTicket() {
    this.router.navigate(['/CommentTicket'], { replaceUrl: true });
  }
  goToCutomAnalytics() {
    this.router.navigate(['/CutomAnalytics'], { replaceUrl: true });
  }
  goToWeeklyAnalytics() {
    this.router.navigate(['/WeeklyAnalytics'], { replaceUrl: true });
  }
  goToMonthlylyAnalytics() {
    this.router.navigate(['/MonthlylyAnalytics'], { replaceUrl: true });
  }
  goToYearlyAnalytics() {
    this.router.navigate(['/YearlyAnalytics'], { replaceUrl: true });
  } 
}
function extractMenuNames(menuList: any[]): string[] {
  let result: string[] = [];

  menuList.forEach(menu => {
    // If url starts with "/", take the last part after "/"
    if (menu.url && menu.url.startsWith("/")) {
      const name = menu.url.split("/").pop(); // e.g. "/Agentqueue" → "Agentqueue"
      if (name) result.push(name);
    }

    // Recursively check subMenus if available
    if (menu.subMenus && menu.subMenus.length > 0) {
      result = result.concat(extractMenuNames(menu.subMenus));
    }
  });

  return result;
}