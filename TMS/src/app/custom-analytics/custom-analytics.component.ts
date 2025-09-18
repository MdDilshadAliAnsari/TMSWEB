 
import { AfterViewInit,OnInit , Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Router, ActivatedRoute } from '@angular/router';
import { ResolvedUnresolvedChartComponent } from '../Analysis/resolved-unresolved-chart-component/resolved-unresolved-chart-component.component';
import { IssueResolutionChartComponent } from '../Analysis/issue-resolution-chart/issue-resolution-chart.component';
import { SupportStatusChartComponent } from '../Analysis/support-status-chart/support-status-chart.component';
import { NoofTicketsamessueComponent } from '../Analysis/noof-ticketsamessue/noof-ticketsamessue.component';
import { NoofTicketbyDeveloperComponent } from '../Analysis/noof-ticketby-developer/noof-ticketby-developer.component';
import { SupportrequestBarComponent } from '../Analysis/supportrequest-bar/supportrequest-bar.component';
import { ParametercustomComponent } from '../Analysis/parametercustom/parametercustom.component';


@Component({
  selector: 'app-cutom-analytics',
  standalone: true,
  imports: [CommonModule, ResolvedUnresolvedChartComponent,
    IssueResolutionChartComponent,SupportStatusChartComponent ,
    NoofTicketsamessueComponent,NoofTicketbyDeveloperComponent,
    SupportrequestBarComponent,ParametercustomComponent],
  templateUrl: './custom-analytics.component.html',
  styleUrl: './custom-analytics.component.css'
})
export class CustomAnalyticsComponent {

}



 