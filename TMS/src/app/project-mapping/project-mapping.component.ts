import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/Task.service';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MessageBoxComponent } from '../shared/message-box/message-box.component';

type UserProjectRow = {
  userName: string;
  projects: Record<string, boolean>;
};

@Component({
  selector: 'app-project-mapping',
  standalone: true,
  imports: [CommonModule, FormsModule, MessageBoxComponent],
  templateUrl: './project-mapping.component.html',
  styleUrls: ['./project-mapping.component.css']
})
export class ProjectMappingComponent implements OnInit {
  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  confirmTitle: string = '';
  confirmMessage: string = '';
  showConfirmBox: boolean = false;
  assignedProjects: string = '';
  errorMessage = '';
 

  // store the user pending update
  userPendingUpdate: UserProjectRow | null = null;

  users = signal<UserProjectRow[]>([]);

  projectNames = computed(() => {
    const set = new Set<string>();
    for (const u of this.users()) {
      Object.keys(u.projects).forEach((p) => set.add(p));
    }
    return Array.from(set).sort();
  });

  ngOnInit(): void {
    this.LoadProjASSIGN();
  }

  // Triggered when clicking update button
  updateUser(user: UserProjectRow) {
    const assignedProjects = Object.keys(user.projects)
      .filter((p) => user.projects[p])
      .join(',');

    // store the user until confirm
    this.userPendingUpdate = user;

    this.confirmTitle = 'Confirm Update';
    this.confirmMessage = `Are you sure you want to update?\n\nUser: ${user.userName}\nProjects: ${assignedProjects || 'None'}`;
    this.showConfirmBox = true;
  }

  onConfirmUpdate(result: boolean) {
    this.showConfirmBox = false;
  
    if (result && this.userPendingUpdate) {
      const user = this.userPendingUpdate;
      this.assignedProjects = Object.keys(user.projects)
        .filter((p) => user.projects[p])
        .join(',');
  
      if (this.assignedProjects === '') {
        // ⚠️ Important: if you really want to send "NA", keep this line
        // Otherwise, send '' so backend can unassign all
        this.assignedProjects = 'NA';
      }
  
      // Call API to save
      this.taskService.updateProjASSIGN(user.userName, this.assignedProjects).subscribe({
        next: (res: any) => {
          try {
            const message = res?.response?.result?.[0]?.data || 'Unknown response'; 
            console.log('Update success:', res); 
            // ✅ Always reload table with fresh data
            this.LoadProjASSIGN();
            this.showTemporaryError('Project Assign / Un Assign successfully');
          } catch (e) {
            console.error('Invalid API response format', e);
          }
        },
        error: (err: any) => {
          console.error('Save failed', err);
          alert('Update failed. Please try again.');
          this.showTemporaryError('Project Assign / Un Assign failed. Please try again.');
        }
      });
    } else {
      console.log('❌ Update cancelled!');
    }
  
    // clear pending user
    this.userPendingUpdate = null;
  }
  

  LoadProjASSIGN(): void {
    this.taskService.loadProjASSIGN().subscribe((res: any) => {
      try {
        const raw = res?.response?.result?.[0]?.data || '[]';
        const parsed = JSON.parse(raw);

        const mapped: UserProjectRow[] = parsed.map((row: any) => {
          const projectMap: Record<string, boolean> = {};
          Object.keys(row).forEach((key) => {
            if (key !== 'UserName') projectMap[key] = !!row[key];
          });
          return { userName: row.UserName, projects: projectMap };
        });

        this.users.set(mapped); // ✅ rebind table
      } catch (e) {
        console.error('Invalid JSON in LoadProjASSIGN', e);
        this.users.set([]);
      }
    });
  }


  private showTemporaryError(message: string): void {
    this.errorMessage = message;
    setTimeout(() => {
      this.errorMessage = '';
    }, 2000);
  }
}
