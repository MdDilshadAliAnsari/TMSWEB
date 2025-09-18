import { AfterViewInit,OnInit , Component ,HostListener} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../services/Task.service';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent  implements OnInit, AfterViewInit {
  
 isLoading: boolean = true;   // loader flag
  DashboardPart1:     any[] = []; 
  DashboardPart2:     any[] = []; 
  DashboardPart3:     any[] = []; 
  DashboardPart4:     any[] = [];   
  labels:             any[] = [];
  ticketsSubmitted:   any[] = [];
  ticketsSolved:      any[] = [];
  private dataLoadCount = 0;
  points: Point[] = [];
  //dataPoints:      any[] = [];
  dataPoints: {
    x: number,
    y: number,
    value: number,
    label: string,
    datasetLabel: string
  }[] = [];
 
  // labels: any[] = [
  //   "20-Mar", "21-Mar", "22-Mar", "23-Mar", "24-Mar", "25-Mar", "26-Mar", "27-Mar", "28-Mar", "29-Mar", "30-Mar",
  //   "31-Mar", "01-Apr", "02-Apr", "03-Apr", "04-Apr", "05-Apr", "06-Apr", "07-Apr", "08-Apr", "09-Apr", "10-Apr", "11-Apr", "12-Apr", "13-Apr", "14-Apr", "15-Apr", "16-Apr"
  // ];

  // ticketsSubmitted: any[] = [
  //   30, 25, 20, 10, 40, 50, 35, 30, 60, 40, 10,
  //   25, 35, 50, 45, 60, 70, 55, 40, 80, 60, 65, 70, 75, 80, 85, 90, 40
  // ];

  // ticketsSolved: any[] = [
  //   100, 75, 70, 60, 85, 80, 90, 120, 160, 150, 20,
  //   50, 20, 60, 80, 90, 85, 70, 90, 60, 55, 75, 85, 90, 100, 110, 95, 70
  // ];


  constructor(
    private taskService: TaskService, 
    private router: Router,
    private route: ActivatedRoute
  ) {}


  ngOnInit(): void {
    this.isLoading = true;   // show spinner
    this.dataLoadCount = 0; // Reset
    this.LoadData1();
    this.LoadData2();
    this.LoadData3();
    this.LoadData4();
    this.LoadData5(); 
    this.LoadData6();
    this.LoadData7();
    this.isLoading = false;  // hide spinner after binding
  }
  ngAfterViewInit(): void {  
    this.drawCanvas();
  }
 

  

  

  LoadData1(): void {
    this.taskService.loadDashboardPart1().subscribe({
      next: (res: any) => {
        this.DashboardPart1 = res?.response?.result || []; 
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
        this.DashboardPart1 = [];
      }
    });
  }
  LoadData2(): void {
    this.taskService.loadDashboardPart2().subscribe({
      next: (res: any) => {
        this.DashboardPart2 = res?.response?.result || []; 
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
        this.DashboardPart2 = [];
      }
    });
  }

  LoadData3(): void {
    this.taskService.loadDashboardPart3().subscribe({
      next: (res: any) => {
        this.DashboardPart3 = res?.response?.result || []; 
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
        this.DashboardPart3 = [];
      }
    });
  } 
  LoadData4(): void {
    this.taskService.loadDashboardPart4().subscribe({
      next: (res: any) => {
        this.DashboardPart4 = res?.response?.result || []; 
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
        this.DashboardPart4 = [];
      }
    });
  }
 
  onDataLoaded(): void {
    this.dataLoadCount++;
    if (this.dataLoadCount === 3) {
      this.drawCanvas();
    }
  }
  LoadData5(): void {
    this.taskService.loadDashboardPart5().subscribe({
      next: (res: any) => {  
        const labelString = res?.response?.result?.[0]?.labels || '';  
        this.labels = labelString.split(',');  
        this.onDataLoaded();
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
        this.onDataLoaded();
        
      }
    });
  }

  LoadData6(): void {
    this.taskService.loadDashboardPart6().subscribe({
      next: (res: any) => { 
 
        const ticketsSubmittedString = res?.response?.result?.[0]?.ticketsSubmitted || '';  
        this.ticketsSubmitted = ticketsSubmittedString.split(',').map((x: string) => Number(x.trim())); 
        this.onDataLoaded();
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
        this.onDataLoaded();
    
      }
    });
  }

  LoadData7(): void {
    this.taskService.loadDashboardPart7().subscribe({
      next: (res: any) => {    
         const ticketsSolvedString = res?.response?.result?.[0]?.ticketsSolved || '';  
         this.ticketsSolved = ticketsSolvedString.split(',').map((x: string) => Number(x.trim())); 
         this.onDataLoaded();
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
        this.onDataLoaded();
      }
    });
  }

  drawCanvas(): void {
    const canvas = document.getElementById('performanceCanvas') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    this.points = [];

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padding = 50;
    const chartHeight = canvas.height - padding * 2;
    const chartWidth = canvas.width - padding * 2;

    const maxValue = Math.max(...this.ticketsSubmitted, ...this.ticketsSolved);

    const stepX = chartWidth / (this.labels.length - 1);
    const scaleY = (value: number) =>
      chartHeight - (value / maxValue) * chartHeight + padding;

    // Calculate points positions
    for (let idx = 0; idx < this.labels.length; idx++) {
      const x = padding + stepX * idx;
      const ySubmitted = scaleY(this.ticketsSubmitted[idx]);
      const ySolved = scaleY(this.ticketsSolved[idx]);

      this.points.push({
        x,
        label: this.labels[idx],
        Submitted: this.ticketsSubmitted[idx],
        Solved: this.ticketsSolved[idx],
        ySubmitted,
        ySolved,
      });
    }

    // Draw axes
    ctx.strokeStyle = 'black';
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();

    // Draw lines helper
    const drawLine = (data: number[], color: string) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      data.forEach((val, idx) => {
        const x = padding + stepX * idx;
        const y = scaleY(val);
        idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.stroke();
    };

    drawLine(this.ticketsSubmitted, '#e74c3c');
    drawLine(this.ticketsSolved, '#2ecc71');

    // Draw dots helper
    const drawDots = (data: number[], color: string) => {
      data.forEach((val, idx) => {
        const x = padding + stepX * idx;
        const y = scaleY(val);
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
      });
    };

    drawDots(this.ticketsSubmitted, '#e74c3c');
    drawDots(this.ticketsSolved, '#2ecc71');

    // Draw Y axis labels
    ctx.fillStyle = 'black';
    ctx.font = '14px Arial';
    const yStep = Math.ceil(maxValue / 5);
    for (let i = 0; i <= maxValue; i += yStep) {
      const y = scaleY(i);
      ctx.beginPath();
      ctx.moveTo(padding - 5, y);
      ctx.lineTo(padding, y);
      ctx.strokeStyle = 'black';
      ctx.stroke();
      ctx.fillText(i.toString(), padding - 35, y + 4);
    }

    // Draw X axis labels every 3
    ctx.fillStyle = 'black';
    ctx.font = '14px Arial';
    this.labels.forEach((label, idx) => {
      if (idx % 3 === 0) {
        const x = padding + stepX * idx;
        ctx.fillText(label, x - 10, canvas.height - padding + 20);
      }
    });

    // Legend
    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(canvas.width - 140, 20, 10, 10);
    ctx.fillStyle = '#000';
    ctx.fillText('Submit Data', canvas.width - 120, 30);

    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(canvas.width - 140, 40, 10, 10);
    ctx.fillStyle = '#000';
    ctx.fillText('Solved Data', canvas.width - 120, 50);
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    const canvas = document.getElementById('performanceCanvas') as HTMLCanvasElement;
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    this.drawCanvas();

    for (const p of this.points) {
      // Check if mouse is close horizontally to point
      if (Math.abs(mouseX - p.x) < 8) {
        const tooltipX = p.x + 10;
        const tooltipY = 30;

        const width = 150;
        const height = 60;

        // Draw tooltip background
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(tooltipX, tooltipY, width, height);

        // Tooltip text
        ctx.fillStyle = 'white';
        ctx.font = '12px Arial';
        ctx.fillText(`Label: ${p.label}`, tooltipX + 10, tooltipY + 20);
        ctx.fillStyle = '#e74c3c';
        ctx.fillText(`Submitted: ${p.Submitted}`, tooltipX + 10, tooltipY + 40);
        ctx.fillStyle = '#2ecc71';
        ctx.fillText(`Solved: ${p.Solved}`, tooltipX + 10, tooltipY + 55);  // adjusted from 60 to 55

        break;
      }
    }
  }
}  
interface Point {
  x: number;
  label: string;
  Submitted: number;
  Solved: number;
  ySubmitted: number;
  ySolved: number;
}