// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// @Component({
//   selector: 'app-teamqueue',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './teamqueue.component.html',
//   styleUrl: './teamqueue.component.css'
// })
// export class TeamqueueComponent {
//   columns = [
//     { title: 'No Due Date', color: '#28a745', key: 'noDueDate' },
//     { title: 'Overdue', color: '#dc3545', key: 'overdue' },
//     { title: 'Due in 1 hour', color: '#000', key: 'dueIn1h' },
//     { title: 'Due in 6 hours', color: '#000', key: 'dueIn6h' },
//     { title: 'On Hold', color: '#fd7e14', key: 'onHold' }
//   ];

//   tickets: { [key: string]: Ticket[] } = {
//     noDueDate: [
//       { title: 'AuditSummaryReport', id: 2064, assigned: 'Dilshad123', dueDate: '07 Mar', status: 'Open' },
//       { title: 'Re: Incomplete Data in Financial Analysis Report for the Month of July', id: 20250806103427, assigned: 'Dilshad123', dueDate: '07 Mar', status: 'Open' }
//     ],
//     overdue: [],
//     dueIn1h: [{ title: 'Shared with Team CoPA server July 2025 list', id: 20250806103428, assigned: 'Venkat123', dueDate: '07 Mar', status: 'Open' }],
//     dueIn6h: [{ title: 'Shared with Team CoPA server Aug 2025 list', id: 20250806103420, assigned: 'Mano111', dueDate: '08 Mar', status: 'Open' }],
//     onHold: []
//   };
// }

// interface Ticket {
//   title: string;
//   id: number;
//   assigned: string;
//   dueDate?: string;
//   status: string;
// }



import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/Task.service';
import { Router, ActivatedRoute } from '@angular/router';  
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-teamqueue',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './teamqueue.component.html',
  styleUrl: './teamqueue.component.css'
})
export class TeamqueueComponent {

  isLoading: boolean = true;   // loader flag
  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) { } 

  // ✅ tickets grouped by category
  tickets: { [key: string]: TeamQueueResponse[] } = {
    noDueDate: [],
    overdue: [],
    dueIn1h: [],
    dueIn6h: [],
    onHold: []
  };

  ngOnInit(): void { 
    this.isLoading = true;   // show spinner
    this.LoadAGENTQUEUE(); 
    this.isLoading = false;  // hide spinner after binding
  }

  LoadAGENTQUEUE(): void {
    this.taskService.loadTeamqueue().subscribe((res: any) => {
      const result = res?.response?.result?.[0] || {}; 

      try {
        const parsed = JSON.parse(result?.data || '[]');

        // Reset groups
        this.tickets = { noDueDate: [], overdue: [], dueIn1h: [], dueIn6h: [], onHold: [] };

        // Ensure parsed is array
        const items = Array.isArray(parsed) ? parsed : [parsed];

        items.forEach((item: any) => {
          const ticket: TeamQueueResponse = {
            mainId : Number(item.mainId) || 0,
            id     : String(item.id ?? '0'),
            title  : item.title ?? 'NA',
            user   : item.user ?? 'NA',
            date   : item.date ?? 'NA',
            status : item.status ?? 'NA'  
          };
        
          if (!item.date) {
            this.tickets['noDueDate'].push(ticket);
          } else if (ticket.status === 'Overdue') {
            this.tickets['overdue'].push(ticket);
          } else if (ticket.status === 'DueIn1h') {
            this.tickets['dueIn1h'].push(ticket);
          } else if (ticket.status === 'DueIn6h') {
            this.tickets['dueIn6h'].push(ticket);
          } else if (ticket.status === 'OnHold') {
            this.tickets['onHold'].push(ticket);
          }
        });

      } catch (e) {
        console.error("Invalid JSON in result.data", e);
        this.tickets = { noDueDate: [], overdue: [], dueIn1h: [], dueIn6h: [], onHold: [] };
      }
    });
  } 

  changeStatus(mainId: number) { 
    this.router.navigate(['/changeTaskstatus', mainId]);
  } 

  columns = [
    { title: 'No Due Date', color: '#28a745', key: 'noDueDate' },
    { title: 'Overdue', color: '#dc3545', key: 'overdue' },
    { title: 'Due in 1 hour', color: '#000', key: 'dueIn1h' },
    { title: 'Due in 6 hours', color: '#000', key: 'dueIn6h' },
    { title: 'On Hold', color: '#fd7e14', key: 'onHold' }
  ];


  getUsername(email: string): string {
    return email?.split('@')[0] || '';
  }
}

interface TeamQueueResponse {
  mainId: number;
  id: string;
  title: string;
  user: string;
  date: string; 
  status: string;
 
}

