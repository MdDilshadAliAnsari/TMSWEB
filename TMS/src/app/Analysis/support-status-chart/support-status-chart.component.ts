import { OnInit, Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/Task.service';
import { SharedDataService } from '../../services/shared-data.service';
import { Subscription } from 'rxjs';
import { SharedValue } from '../../services/shared-data.service';

interface SupportStatusData {
  new: number;
  inprocess: number;
  resolved: number;
  hold: number;
  closed: number;
}

@Component({
  selector: 'app-support-status-chart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './support-status-chart.component.html',
  styleUrls: ['./support-status-chart.component.css']
})
export class SupportStatusChartComponent implements OnInit, OnDestroy {
  loadAnalyticsPart2: SupportStatusData[] = [];
  subscription?: Subscription;

  new = 0;
  inprocess = 0;
  resolved = 0;
  hold = 0;
  closed = 0;
  stype:string='';
  readonly radius = 15.9155;
  readonly circumference = 2 * Math.PI * this.radius;

  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute,
    private sharedService: SharedDataService
  ) {}

  // ngOnInit(): void {
  //   this.subscription = this.sharedService.currentValue$.subscribe((val: number) => {
  //     this.LoadData1(Number(val), "Day");
  //   });
  // }

  ngOnInit(): void {
    // this.subscription = this.sharedService.currentValue$.subscribe((val: SharedValue) => {
    //   const numVal = Number(val.value);

    //   this.LoadData1(numVal, val.type);
    // });
    this.subscription = this.sharedService.currentValue$.subscribe((val: SharedValue) => {
      if (val) {
        const valnum = val.value;
        const type   = val.type;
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
        this.LoadData1(valnum, this.stype);
      }
    });
  } 
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  LoadData1(value: string, type: string): void {
    this.taskService.loadAnalytics2(value, type).subscribe({
      next: (res: any) => {
        this.loadAnalyticsPart2 = res?.response?.result || [];
        if (this.loadAnalyticsPart2.length > 0) {
          const d = this.loadAnalyticsPart2[0];
          this.new = d.new || 0;
          this.inprocess = d.inprocess || 0;
          this.resolved = d.resolved || 0;
          this.hold = d.hold || 0;
          this.closed = d.closed || 0; 
          this.calculatePercentages();
        } else {
          this.new = this.inprocess = this.resolved = this.hold = this.closed = 0;
          this.calculatePercentages();
        }
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
        this.new = this.inprocess = this.resolved = this.hold = this.closed = 0;
        this.calculatePercentages();
      }
    });
  }

  get total(): number {
    return this.new + this.inprocess + this.resolved + this.hold + this.closed || 0;
  }

  get newPercent(): string {
    return ((this.new / this.total) * 100).toFixed(3);
  }
  //get newPercent(): number { return (this.new / this.total) * 100; }
  get inprocessPercent(): string { return ((this.inprocess / this.total) * 100).toFixed(3); }
  get resolvedPercent(): string { return ((this.resolved / this.total) * 100).toFixed(3); }
  get holdPercent(): string { return ((this.hold / this.total) * 100).toFixed(3); }
  get closedPercent(): string { return ((this.closed / this.total) * 100).toFixed(3); }

  // Stroke lengths
  get newStroke(): string {
    const newPerc= Number(this.newPercent);
    const v = (newPerc/ 100) * this.circumference;
    return `${v} ${this.circumference - v}`;
  }
  get inprocessStroke(): string {
    const inprocessper= Number(this.inprocessPercent);
    const v = (inprocessper/ 100) * this.circumference;
    return `${v} ${this.circumference - v}`;
  }
  get resolvedStroke(): string {
    const resolvedPer= Number(this.resolvedPercent);
    const v = (resolvedPer / 100) * this.circumference;
    return `${v} ${this.circumference - v}`;
  }
  get holdStroke(): string {
    const holdPer= Number(this.holdPercent);
    const v = (holdPer / 100) * this.circumference;
    return `${v} ${this.circumference - v}`;
  }
  get closedStroke(): string {
    const closedPer= Number(this.closedPercent);
    const v = (closedPer/ 100) * this.circumference;
    return `${v} ${this.circumference - v}`;
  } 
 
// Cumulative offsets so arcs don't overlap
get newOffset(): number {
  return 0;
}

get inprocessOffset(): number {
  const newPerc= Number(this.newPercent);
  return -(this.circumference * (newPerc / 100));
}
 
get resolvedOffset(): number {
  const newPerc = Number(this.newPercent);
  const inprocessPerc = Number(this.inprocessPercent);
  return -(this.circumference * ((newPerc + inprocessPerc) / 100));
}

get holdOffset(): number {
  const newPerc= Number(this.newPercent);
  const inprocessPerc= Number(this.inprocessPercent);
  const resolvedPerc= Number(this.resolvedPercent);
  return -(this.circumference * ((newPerc + inprocessPerc + resolvedPerc) / 100));
}

get closedOffset(): number {
  const newPerc= Number(this.newPercent);
  const inprocessPerc= Number(this.inprocessPercent);
  const resolvedPerc= Number(this.resolvedPercent);
  const holdPer= Number(this.holdPercent);
  return -(this.circumference * ((newPerc + inprocessPerc+ resolvedPerc +holdPer) / 100));
}   

percentages = {
  new: 0,
  inprocess: 0,
  resolved: 0,
  hold: 0,
  closed: 0
};
calculatePercentages() {
  const total = this.new + this.inprocess + this.resolved + this.hold + this.closed || 1;

  // Raw (with decimals)
  const raw = [
    (this.new / total) * 100,
    (this.inprocess / total) * 100,
    (this.resolved / total) * 100,
    (this.hold / total) * 100,
    (this.closed / total) * 100
  ];

  // Round first 4
  const rounded = raw.slice(0, 4).map(v => Math.round(v));

  // Last one = 100 - sum of first 4
  rounded[4] = 100 - rounded.reduce((a, b) => a + b, 0);

  // Assign to properties
  this.percentages.new = rounded[0];
  this.percentages.inprocess = rounded[1];
  this.percentages.resolved = rounded[2];
  this.percentages.hold = rounded[3];
  this.percentages.closed = rounded[4];
}

}
