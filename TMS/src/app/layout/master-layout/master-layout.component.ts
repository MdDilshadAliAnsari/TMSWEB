import { Component  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { SideNavComponent } from '../side-nav/side-nav.component';
import { TopNavComponent } from '../top-nav/top-nav.component';



@Component({
  selector: 'app-master-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink,SideNavComponent,TopNavComponent],
  templateUrl: './master-layout.component.html',
  styleUrl: './master-layout.component.css'
})
export class MasterLayoutComponent {
    isSideNavOpen = false;

  toggleSideNav() {
    this.isSideNavOpen = !this.isSideNavOpen;
  }
  }


