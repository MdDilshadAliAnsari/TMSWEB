// // // // import { AfterViewInit,OnInit ,OnDestroy, Component, ViewChild, ElementRef ,HostListener} from '@angular/core';
// // // // import { CommonModule } from '@angular/common';
// // // // import { FormsModule } from '@angular/forms';
// // // // import { Router, ActivatedRoute } from '@angular/router';
// // // // import { TaskService } from '../../services/Task.service';
// // // // import { SharedDataService } from '../../services/shared-data.service';
// // // // import { Subscription } from 'rxjs';


// // // // @Component({
// // // //   selector: 'app-resolved-unresolved-chart-component',
// // // //   standalone: true,
// // // //   imports: [CommonModule],
// // // //   templateUrl: './resolved-unresolved-chart-component.component.html',
// // // //   styleUrl: './resolved-unresolved-chart-component.component.css'
// // // // })
// // // // export class ResolvedUnresolvedChartComponent implements AfterViewInit {
// // // //   @ViewChild('chartCanvas', { static: false }) chartCanvas!: ElementRef;
// // // //   subscription?: Subscription;
// // // //   months:             any[] = [];
// // // //   unresolvedData:     any[] = [];
// // // //   resolvedData:       any[] = []; 

// // // //   constructor(
// // // //     private taskService: TaskService, 
// // // //     private router: Router,
// // // //     private route: ActivatedRoute,
// // // //     private sharedService: SharedDataService
// // // //   ) {}
// // // //   // resolvedData = [200, 176, 164, 187, 187, 196, 183, 186, 144, 172, 195, 190];
// // // //   // unresolvedData = [88, 94, 72, 88, 89, 97, 91, 91, 68, 103, 108, 105];
// // // //   // months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  
// // // //   ngOnInit(): void {
// // // //     this.subscription = this.sharedService.currentValue$.subscribe((val: number) => {
// // // //       this.LoadData1(Number(val), "Day");
     
// // // //     });
// // // //   }

// // // //   ngOnDestroy(): void {
// // // //     this.subscription?.unsubscribe();
// // // //   }
// // // //   ngAfterViewInit(): void {
// // // //    this.drawChart();
// // // //   }

// // // //   LoadData1(value: number, type: string): void {
// // // //     this.taskService.loadAnalytics5(value, type).subscribe({
// // // //       next: (res: any) => {  
// // // //         const labelString = res?.response?.result?.[0]?.labels || '';  
// // // //         this.months = labelString.split(',');  
// // // //         alert(this.months[0]);

// // // //         const unresolvedDataString = res?.response?.result?.[0]?.ticketsunResolved || '';  
// // // //         this.unresolvedData = unresolvedDataString.split(',');   

// // // //         const  resolvedDataString = res?.response?.result?.[0]?.ticketSolved || '';  
// // // //         this. resolvedData = resolvedDataString.split(',');   
// // // //       },
// // // //       error: (err) => {
// // // //         console.error('Failed to load dashboard data:', err); 
// // // //       }
// // // //     });
// // // //   }
  

// // // //   drawChart(): void {
// // // //     const canvas: HTMLCanvasElement = this.chartCanvas.nativeElement;
// // // //     const ctx = canvas.getContext('2d');
// // // //     if (!ctx) return;

// // // //     ctx.clearRect(0, 0, canvas.width, canvas.height);
// // // //     const padding = 50;
// // // //     const chartHeight = canvas.height - padding * 2;
// // // //     const chartWidth = canvas.width - padding * 2;
// // // //     const maxValue = 250;
// // // //     const stepX = chartWidth / (this.months.length - 1);

// // // //     const scaleY = (value: number) => chartHeight - (value / maxValue) * chartHeight + padding;

// // // //     // Axes
// // // //     ctx.strokeStyle = 'black';
// // // //     ctx.beginPath();
// // // //     ctx.moveTo(padding, padding);
// // // //     ctx.lineTo(padding, canvas.height - padding);
// // // //     ctx.lineTo(canvas.width - padding, canvas.height - padding);
// // // //     ctx.stroke();

// // // //     // Line drawer
// // // //     const drawLine = (data: number[], color: string) => {
// // // //       ctx.beginPath();
// // // //       ctx.strokeStyle = color;
// // // //       ctx.lineWidth = 2;
// // // //       data.forEach((val, idx) => {
// // // //         const x = padding + stepX * idx;
// // // //         const y = scaleY(val);
// // // //         idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
// // // //       });
// // // //       ctx.stroke();
// // // //     };

// // // //     drawLine(this.resolvedData, '#e74c3c');
// // // //     drawLine(this.unresolvedData, '#2ecc71');

// // // //     // Dots
// // // //     const drawDots = (data: number[], color: string) => {
// // // //       data.forEach((val, idx) => {
// // // //         const x = padding + stepX * idx;
// // // //         const y = scaleY(val);
// // // //         ctx.beginPath();
// // // //         ctx.fillStyle = color;
// // // //         ctx.arc(x, y, 4, 0, 2 * Math.PI);
// // // //         ctx.fill();
// // // //       });
// // // //     };

// // // //     drawDots(this.resolvedData, '#e74c3c');
// // // //     drawDots(this.unresolvedData, '#2ecc71');
 

// // // // // No. Labels on Y-axis
// // // //     ctx.fillStyle = '#333';
// // // //     ctx.font = '12px Arial';
// // // //     const yStep = 50; // interval of 50

// // // //     for (let i = 0; i <= maxValue; i += yStep) {
// // // //       const y = scaleY(i);
// // // //       ctx.beginPath();
// // // //       ctx.moveTo(padding - 5, y);
// // // //       ctx.lineTo(padding, y);
// // // //       ctx.strokeStyle = 'black';
// // // //       ctx.stroke();

// // // //       ctx.fillText(i.toString(), padding - 35, y + 4); // align label left of Y-axis
// // // //     } 


// // // //     // Month Labels on X-axis
// // // //     ctx.fillStyle = '#333';
// // // //     ctx.font = '12px Arial';
// // // //     this.months.forEach((month, idx) => {
// // // //       const x = padding + stepX * idx;
// // // //       ctx.fillText(month, x - 10, canvas.height - padding + 20);
// // // //     });

// // // //     // Legend
// // // //     ctx.fillStyle = '#e74c3c';
// // // //     ctx.fillRect(canvas.width - 140, 20, 10, 10);
// // // //     ctx.fillStyle = '#000';
// // // //     ctx.fillText('Resolved', canvas.width - 120, 30);

// // // //     ctx.fillStyle = '#2ecc71';
// // // //     ctx.fillRect(canvas.width - 140, 40, 10, 10);
// // // //     ctx.fillStyle = '#000';
// // // //     ctx.fillText('Unresolved', canvas.width - 120, 50);
// // // //   }
// // // // }
  
import { AfterViewInit, OnInit, OnDestroy, Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/Task.service';
import { SharedDataService } from '../../services/shared-data.service';
import { Subscription } from 'rxjs';
import { SharedValue } from '../../services/shared-data.service';


interface ChartPoint {
  x: number;
  y: number;
  value: number;
  label: string;
}

@Component({
  selector: 'app-resolved-unresolved-chart-component',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './resolved-unresolved-chart-component.component.html',
  styleUrls: ['./resolved-unresolved-chart-component.component.css']
})
export class ResolvedUnresolvedChartComponent implements AfterViewInit, OnInit, OnDestroy {
  @ViewChild('chartCanvas', { static: false }) chartCanvas!: ElementRef<HTMLCanvasElement>;

  subscription?: Subscription;
  months: string[] = [];
  unresolvedData: number[] = [];
  resolvedData: number[] = [];
  counter:number=0;
  stype:string='';

  // ✅ declare chartPoints for tooltips
  chartPoints: ChartPoint[] = [];
  private activeTooltip: { x: number, y: number, text: string } | null = null;
  private tooltipTimeout: any = null;

  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute,
    private sharedService: SharedDataService 
  ) {}

  // ngOnInit(): void {
  //   this.subscription = this.sharedService.currentValue$.subscribe((val: number) => {
  //     this.LoadData1(val, 'Day');
  //   });
  // }


  ngOnInit(): void {
    this.subscription = this.sharedService.currentValue$.subscribe((val: SharedValue) => {
      const numVal =  (val.value);
      const type =  (val.type); 
      if(val.type='Custom'){ this.counter=Number(3);}else{ this.counter=Number(numVal);}  

      const currentUrl = this.router.url;  
      
        switch (currentUrl) {
          case '/Analytics':
            this.stype='Day';   // week
            break;
    
          case '/WeeklyAnalytics':
            this.stype='Week';  // month
            break;
    
          case '/MonthlyAnalytics':
            this.stype='Month';  // quarter
            break;
          case '/YearlyAnalytics':
            this.stype='Year';  // quarter
              break;
          default:
            this.stype='Custom';   // fallback
            break;
        }
      this.LoadData1(numVal, this.stype);
    });
  }
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  ngAfterViewInit(): void {
    this.drawChart(); 
  }

  LoadData1(value: string, type: string): void {
    this.taskService.loadAnalytics5(value, type).subscribe({
      next: (res: any) => {
        const result = res?.response?.result?.[0];

        // ✅ Months
        const labelString = result?.labels || '';
        this.months = labelString ? labelString.split(',') : [];

        // ✅ Unresolved
        const unresolvedDataString = result?.ticketsunResolved || '';
        this.unresolvedData = unresolvedDataString
          ? String(unresolvedDataString).split(',').map((v: string) => Number(v) || 0)
          : [];

        // ✅ Resolved
        const resolvedDataString = result?.ticketSolved || '';
        this.resolvedData = resolvedDataString
          ? String(resolvedDataString).split(',').map((v: string) => Number(v) || 0)
          : [];

        // Redraw chart
        this.drawChart();
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
      }
    });
  }

  drawChart(): void {
    const canvas = this.chartCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
  
    const padding = 50;
    const chartHeight = canvas.height - padding * 2;
    const chartWidth = canvas.width - padding * 2;
    const maxValue = Math.max(250, ...this.resolvedData, ...this.unresolvedData);
    const stepX = this.months.length > 1 ? chartWidth / (this.months.length - 1) : chartWidth;
  
    const scaleY = (value: number) =>
      chartHeight - (value / maxValue) * chartHeight + padding;
  
    // ✅ reset points
    this.chartPoints = [];
  
    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  
    // Axes
    ctx.strokeStyle = 'black';
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();
  
    // Draw Line Function
    const drawLine = (data: number[], color: string, label: string) => {
      if (!data.length) return;
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      data.forEach((val, idx) => {
        const x = padding + stepX * idx;
        const y = scaleY(val);
        idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  
        // store point for tooltip
        this.chartPoints.push({ x, y, value: val, label: `${label} (${this.months[idx]})` });
      });
      ctx.stroke();
    };
  
    drawLine(this.resolvedData, '#e74c3c', 'Resolved');
    drawLine(this.unresolvedData, '#2ecc71', 'Unresolved');
  
    // Dots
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
  
    drawDots(this.resolvedData, '#e74c3c');
    drawDots(this.unresolvedData, '#2ecc71');
  
    // Y-axis
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    const yStep = 50;
  
    for (let i = 0; i <= maxValue; i += yStep) {
      const y = scaleY(i);
      ctx.beginPath();
      ctx.moveTo(padding - 5, y);
      ctx.lineTo(padding, y);
      ctx.stroke();
      ctx.fillText(i.toString(), padding - 35, y + 4);
    }
  
 
    // X-axis (only 6 ticks)
// X-axis labels (fixed max 6 labels)
const totalMonths = this.months.length;
const maxLabels = this.counter; // ✅ only 6 labels maximum
const step = Math.ceil(totalMonths / (maxLabels - 1));

for (let i = 0; i < totalMonths; i++) {
  if (i % step === 0 || i === totalMonths - 1) {
    const x = padding + stepX * i;
    ctx.fillText(this.months[i], x - 15, canvas.height - padding + 20);
  }
}


    // // X-axis
    // this.months.forEach((month, idx) => {
    //   const x = padding + stepX * idx;
    //   ctx.fillText(month, x - 10, canvas.height - padding + 20);
    // });
  
    // Legend
    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(canvas.width - 140, 20, 10, 10);
    ctx.fillStyle = '#000';
    ctx.fillText('Resolved', canvas.width - 120, 30);
  
    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(canvas.width - 140, 40, 10, 10);
    ctx.fillStyle = '#000';
    ctx.fillText('Unresolved', canvas.width - 120, 50);
  
    // ✅ attach tooltip event only once
    canvas.onmousemove = (e: MouseEvent) => this.showTooltip(e, ctx, canvas);
  }
  
  private showTooltip(e: MouseEvent, ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
  
    // Always redraw base chart
    this.drawChart();
  
    let found = false;
  
    for (const p of this.chartPoints) {
      const dx = mouseX - p.x;
      const dy = mouseY - p.y;
  
      if (Math.sqrt(dx * dx + dy * dy) <= 6) {
        const text = `${p.label}: ${p.value}`;
  
        this.activeTooltip = { x: mouseX, y: mouseY, text };
        this.drawTooltip(ctx); // draw immediately
  
        // Reset timeout → tooltip stays for 2s
        clearTimeout(this.tooltipTimeout);
        this.tooltipTimeout = setTimeout(() => {
          this.activeTooltip = null;
          this.drawChart(); // clear tooltip after 2s
        }, 2000);
  
        found = true;
        break;
      }
    }
  
    if (!found && this.activeTooltip) {
      // keep showing existing tooltip until timeout ends
      this.drawTooltip(ctx);
    }
  }
  
  private drawTooltip(ctx: CanvasRenderingContext2D) {
    if (!this.activeTooltip) return;
  
    const { x, y, text } = this.activeTooltip;
  
    ctx.fillStyle = 'gray';
    const textWidth = ctx.measureText(text).width + 10;
    ctx.fillRect(x + 10, y - 30, textWidth, 20);
  
    ctx.fillStyle = 'white';
    ctx.font = '12px Arial';
    ctx.fillText(text, x + 15, y - 15);
  }
  

}
