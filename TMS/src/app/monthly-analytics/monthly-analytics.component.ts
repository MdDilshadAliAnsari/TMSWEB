import { AfterViewInit,OnInit , Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Router, ActivatedRoute } from '@angular/router';
import { ResolvedUnresolvedChartComponent } from '../Analysis/resolved-unresolved-chart-component/resolved-unresolved-chart-component.component';
import { IssueResolutionChartComponent } from '../Analysis/issue-resolution-chart/issue-resolution-chart.component';
import { SupportStatusChartComponent } from '../Analysis/support-status-chart/support-status-chart.component';
import { NoofTicketsamessueComponent } from '../Analysis/noof-ticketsamessue/noof-ticketsamessue.component';
import { NoofTicketbyDeveloperComponent } from '../Analysis/noof-ticketby-developer/noof-ticketby-developer.component';
import { SupportrequestBarComponent } from '../Analysis/supportrequest-bar/supportrequest-bar.component';
import { ParameterMonthsComponent } from '../Analysis/parameter-months/parameter-months.component';

@Component({
  selector: 'app-monthly-analytics',
  standalone: true,
  imports: [CommonModule, ResolvedUnresolvedChartComponent,
    IssueResolutionChartComponent,SupportStatusChartComponent ,
    NoofTicketsamessueComponent,NoofTicketbyDeveloperComponent,
    SupportrequestBarComponent,ParameterMonthsComponent],
  templateUrl: './monthly-analytics.component.html',
  styleUrl: './monthly-analytics.component.css'
})
export class MonthlyAnalyticsComponent {

}
