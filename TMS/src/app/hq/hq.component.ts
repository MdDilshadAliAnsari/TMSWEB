import { OnInit, AfterViewInit, Component, ElementRef, ViewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/Task.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-hq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hq.component.html',
  styleUrls: ['./hq.component.css']
})
export class HQComponent implements OnInit, AfterViewInit {
  isLoading: boolean = true;   // loader flag
  @ViewChild('chartCanvas', { static: false }) chartCanvas!: ElementRef<HTMLCanvasElement>;
  points: Point[] = []; 

  labels: string[] = [];
  incomingData: number[] = [];
  outgoingData: number[] = []; 
  incoming : number=0;
  outgoing : number=0; 
  // Option 1: Define exact structure
data: {
  totalUnassigned: number;
  unassignedOnHold: number;
  unassignedOpen: number;
  dueInOneHour: number;
  overdue: number;
} = {
  totalUnassigned: 0,
  unassignedOnHold: 0,
  unassignedOpen: 0,
  dueInOneHour: 0,
  overdue: 0
};

Developers: CommonResponse[] = [];
Customers : CommonResponse[] = [];
TopTask   : CommonResponse[] = [];



  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute 
  ) {}

  ngOnInit(): void {
    this.isLoading = true;   // show spinner 
    this.LoadHQ1();
    this.isLoading = false;  // hide spinner after binding
  }

  ngAfterViewInit(): void {
    this.isLoading = true;   // show spinner
    this.drawCanvas();
    this.isLoading = false;  // hide spinner after binding
  }

  LoadHQ1(): void {
    this.taskService.loadHQ().subscribe((res: any) => {
      const result = res?.response?.result?.[0] || {};
      
      const timeString = result?.time || '';
      this.labels = timeString ? timeString.split(',') : []; 
      
      const incomingString: string = result?.incoming || '';
      this.incomingData = incomingString ? incomingString.split(',').map(x => Number(x.trim())) : [];
      
      const outgoingString: string = result?.outgoing || '';
      this.outgoingData = outgoingString ? outgoingString.split(',').map(y => Number(y.trim())) : []; 
      this.drawCanvas();
        //====================================================== 
      const _incoming  = result?.lasthourIncoming || '';
      this.incoming=_incoming;
      const _outgoing    = result?.lasthourOutgoing || '';
      this.outgoing=_outgoing;

     //====================================================== 

       // 1. Parse the JSON string
       const parsed = JSON.parse(result?.unassignedData); 
       // 2. Define your target object with defaults
          this.data = {
            totalUnassigned   : parsed.totalUnassigned || 0,
            unassignedOnHold  : parsed.unassignedOnHold || 0,
            unassignedOpen    : parsed.unassignedOpen || 0,
            dueInOneHour      : parsed.dueInOneHour || 0,    
            overdue           : parsed.overdue || 0             
          } 
 //====================================================== 


          let devData: CommonResponse[] = [];
          if (result.developerData) {
            // handle both stringified JSON and already parsed arrays
            devData = typeof result?.developerData === 'string'
              ? JSON.parse(result?.developerData)
              : result?.developerData;
          } 
          this.Developers = devData;
          //====================================================== 


          let CustData: CommonResponse[] = [];
          if (result?.customerData) {
            // handle both stringified JSON and already parsed arrays
            CustData = typeof result?.customerData === 'string'
              ? JSON.parse(result?.customerData)
              : result?.customerData;
          } 
          this.Customers = CustData;
    //======================================================  
          let ToptskData: CommonResponse[] = [];
          if (result?.latestTaskData) {
            // handle both stringified JSON and already parsed arrays
            ToptskData = typeof result?.latestTaskData === 'string'
              ? JSON.parse(result?.latestTaskData)
              : result?.latestTaskData;
          } 
          this.TopTask = ToptskData;


    });
  }







 




  drawCanvas(): void { 
    const canvas = this.chartCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!this.labels.length || (!this.incomingData.length && !this.outgoingData.length)) {
      ctx.fillStyle = 'gray';
      ctx.font = '16px Arial';
      ctx.fillText('No data available', canvas.width / 2 - 50, canvas.height / 2);
      return;
    }

    const padding = 50;
    const chartHeight = canvas.height - padding * 2;
    const chartWidth = canvas.width - padding * 2;

    const maxValue = Math.max(
      1, // avoid divide by 0
      ...this.incomingData,
      ...this.outgoingData
    );

    const stepX = this.labels.length > 1 ? chartWidth / (this.labels.length - 1) : chartWidth;

    const scaleY = (value: number) =>
      chartHeight - (value / maxValue) * chartHeight + padding;

    this.points = [];

    for (let idx = 0; idx < this.labels.length; idx++) {
      this.points.push({
        x: padding + stepX * idx,
        label: this.labels[idx],
        incoming: this.incomingData[idx] || 0,
        outgoing: this.outgoingData[idx] || 0,
        yIncoming: scaleY(this.incomingData[idx] || 0),
        yOutgoing: scaleY(this.outgoingData[idx] || 0),
      });
    }

    // ✅ Now continue with your axes, lines, dots, legend drawing...
    // (your original drawing code can remain here)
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

    drawLine(this.incomingData, '#e74c3c');
    drawLine(this.outgoingData, '#2ecc71');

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

    drawDots(this.incomingData, '#e74c3c');
    drawDots(this.outgoingData, '#2ecc71');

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
    ctx.fillRect(canvas.width - 140, 0, 10, 10);
    ctx.fillStyle = '#000';
    ctx.fillText('Incoming Data', canvas.width - 120, 10);

    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(canvas.width - 140, 20, 10, 10);
    ctx.fillStyle = '#000';
    ctx.fillText('Outgoing Data', canvas.width - 120, 30);

  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    const canvas = this.chartCanvas.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    this.drawCanvas();

    for (const p of this.points) {
      if (Math.abs(mouseX - p.x) < 8) {
        const tooltipX = p.x + 10;
        const tooltipY = 30;

        ctx.fillStyle = 'rgba(15,30,45,60)';
        ctx.fillRect(tooltipX, tooltipY, 150, 60);

        ctx.fillStyle = 'white';
        ctx.font = '12px Arial';
        ctx.fillText(`Label: ${p.label}`, tooltipX + 10, tooltipY + 20);
        ctx.fillStyle = '#e74c3c';
        ctx.fillText(`Incoming: ${p.incoming}`, tooltipX + 10, tooltipY + 40);
        ctx.fillStyle = '#2ecc71';
        ctx.fillText(`Outgoing: ${p.outgoing}`, tooltipX + 10, tooltipY + 55);
        break;
      }
    }
  }


 
  getNeedleRotation(value: number): string {
    const maxValue = 50;
    // Map value from 0-50 to -90deg to +90deg (half circle)
    const degrees = (value / maxValue) * 180 - 90;
    return `rotate(${degrees}deg)`;
  } 
}

interface Point {
  x: number;
  label: string;
  incoming: number;
  outgoing: number;
  yIncoming: number;
  yOutgoing: number;
}


interface CommonResponse {
  initials: string;
  name: string;
  col1: number;
  col2: number;
  col3: number;
}
