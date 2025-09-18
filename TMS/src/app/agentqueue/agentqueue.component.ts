import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/Task.service';
import { Router, ActivatedRoute } from '@angular/router';  
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agentqueue',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './agentqueue.component.html',
  styleUrls: ['./agentqueue.component.css']   // ✅ corrected
})
export class AgentqueueComponent {
  isLoading: boolean = true;   // loader flag
  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) { } 

  // ✅ tickets grouped by category
  tickets: { [key: string]: AgentQueueResponse[] } = {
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
    this.taskService.loadAgentqueue().subscribe((res: any) => {
      const result = res?.response?.result?.[0] || {}; 

      try {
        const parsed = JSON.parse(result?.data || '[]');

        // Reset groups
        this.tickets = { noDueDate: [], overdue: [], dueIn1h: [], dueIn6h: [], onHold: [] };

        // Ensure parsed is array
        const items = Array.isArray(parsed) ? parsed : [parsed];

        items.forEach((item: any) => {
          const ticket: AgentQueueResponse = {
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

interface AgentQueueResponse {
  mainId: number;
  id: string;
  title: string;
  user: string;
  date: string; 
  status: string;
 
}

