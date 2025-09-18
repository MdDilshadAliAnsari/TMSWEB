// import {  RouterModule, Routes  } from '@angular/router';
// import { LoginComponent } from './login/login.component';
// import { RegisterComponent } from './register/register.component';
// import { ForgetpwdComponent } from './forgetpwd/forgetpwd.component';
// import { MasterLayoutComponent } from './layout/master-layout/master-layout.component';
// import { AuthGuard } from './auth.guard'; // Adjust path 

 

// export const routes: Routes = [
//   { path: '', redirectTo: 'login', pathMatch: 'full' },
//   { path: 'login', loadComponent: () => import('./login/login.component').then(m => m.LoginComponent) },
//   { path: 'register', loadComponent: () => import('./register/register.component').then(m => m.RegisterComponent) },
//   { path: 'forgetpwd', loadComponent: () => import('./forgetpwd/forgetpwd.component').then(m => m.ForgetpwdComponent) },
 
//   // 🔹 Authenticated (with Master Layout)
//   {
//     path: '',
//     component: MasterLayoutComponent,
//     children: [
//       { path: 'dashboard',  loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),   canActivate: [AuthGuard]},
//       { path: 'Ticket',     loadComponent: () => import('./ticket/ticket.component').then(m => m.TicketComponent),            canActivate: [AuthGuard]},
//       { path: 'Contacts',   loadComponent: () => import('./contacts/contacts.component').then(m => m.ContactsComponent),      canActivate: [AuthGuard]},
//       { path: 'Customers',  loadComponent: () => import('./customers/customers.component').then(m => m.CustomersComponent),   canActivate: [AuthGuard]},
//       { path: 'Analytics',  loadComponent: () => import('./analytics/analytics.component').then(m => m.AnalyticsComponent),   canActivate: [AuthGuard]},
//       { path: 'Profile',    loadComponent: () => import('./Profile/profile.component').then(m => m.ProfileComponent),         canActivate: [AuthGuard]},
//       { path: 'ChangePwd',  loadComponent: () => import('./change-pwd/change-pwd.component').then(m => m.ChangePwdComponent), canActivate: [AuthGuard]},
     

//       //=======For Admin Menu==========//
//       { path: 'HQ',                     loadComponent: () => import('./hq/hq.component').then(m => m.HQComponent), canActivate: [AuthGuard]},
//       { path: 'Teamfeeds',              loadComponent: () => import('./teamfeeds/teamfeeds.component').then(m => m.TeamfeedsComponent), canActivate: [AuthGuard]},
//       { path: 'Ticket',                 loadComponent: () => import('./ticket/ticket.component').then(m => m.TicketComponent), canActivate: [AuthGuard]},
//       { path: 'Agentqueue',             loadComponent: () => import('./agentqueue/agentqueue.component').then(m => m.AgentqueueComponent), canActivate: [AuthGuard]},
//       { path: 'Teamqueue',              loadComponent: () => import('./teamqueue/teamqueue.component').then(m => m.TeamqueueComponent), canActivate: [AuthGuard]},
//       { path: 'Customer',               loadComponent: () => import('./customer/customer.component').then(m => m.CustomerComponent), canActivate: [AuthGuard]},
//       { path: 'Developer',              loadComponent: () => import('./developer/developer.component').then(m => m.DeveloperComponent), canActivate: [AuthGuard]},
//       { path: 'user',                   loadComponent: () => import('./user/user.component').then(m => m.UserComponent), canActivate: [AuthGuard]},
//       { path: 'Role',                   loadComponent: () => import('./role/role.component').then(m => m.RoleComponent), canActivate: [AuthGuard]},
//       { path: 'MasterPriority',         loadComponent: () => import('./master-priority/master-priority.component').then(m => m.MasterPriorityComponent), canActivate: [AuthGuard]},
//       { path: 'Taskstatus',             loadComponent: () => import('./taskstatus/taskstatus.component').then(m => m.TaskstatusComponent), canActivate: [AuthGuard]},
//       { path: 'Taskcategory',           loadComponent: () => import('./taskcategory/taskcategory.component').then(m => m.TaskcategoryComponent), canActivate: [AuthGuard]},
//       { path: 'Project',                loadComponent: () => import('./project/project.component').then(m => m.ProjectComponent), canActivate: [AuthGuard]},
//       { path: 'Allticket',              loadComponent: () => import('./allticket/allticket.component').then(m => m.AllticketComponent), canActivate: [AuthGuard]},
//       { path: 'AssignTicket',           loadComponent: () => import('./assign-ticket/assign-ticket.component').then(m => m.AssignTicketComponent), canActivate: [AuthGuard]},
//       { path: 'CommentTicket',          loadComponent: () => import('./comment-ticket/comment-ticket.component').then(m => m.CommentTicketComponent), canActivate: [AuthGuard]},
//       { path: 'CustomAnalytics',        loadComponent: () => import('./custom-analytics/custom-analytics.component').then(m => m.CustomAnalyticsComponent), canActivate: [AuthGuard]},
//       { path: 'WeeklyAnalytics',        loadComponent: () => import('./weekly-analytics/weekly-analytics.component').then(m => m.WeeklyAnalyticsComponent), canActivate: [AuthGuard]},
//       { path: 'MonthlyAnalytics',       loadComponent: () => import('./monthly-analytics/monthly-analytics.component').then(m => m.MonthlyAnalyticsComponent), canActivate: [AuthGuard]},
//       { path: 'YearlyAnalytics',        loadComponent: () => import('./yearly-analytics/yearly-analytics.component').then(m => m.YearlyAnalyticsComponent), canActivate: [AuthGuard]},
//     // Add Child Component  secured routes here
//       { path: 'Editprofile/:userName',    loadComponent: () => import('./editprofile/editprofile.component').then(m => m.EditprofileComponent), canActivate: [AuthGuard]},
//       { path: 'viewuser/:userName',       loadComponent: () => import('./viewuser/viewuser.component').then(m => m.ViewuserComponent), canActivate: [AuthGuard]},
//       { path: 'viewTask/:MainId',         loadComponent: () => import('./view-task/view-task.component').then(m => m.ViewTaskComponent), canActivate: [AuthGuard]},
//       { path: 'changeTaskstatus/:MainId', loadComponent: () => import('./change-taskstatus/change-taskstatus.component').then(m => m.ChangeTaskstatusComponent), canActivate: [AuthGuard]},
//       { path: 'AddcommentTask/:MainId',   loadComponent: () => import('./addcomment-task/addcomment-task.component').then(m => m.AddcommentTaskComponent), canActivate: [AuthGuard]},
//       { path: 'AssignTask/:MainId',       loadComponent: () => import('./assign-task/assign-task.component').then(m => m.AssignTaskComponent), canActivate: [AuthGuard]},
//       { path: 'AddNewTask',               loadComponent: () => import('./add-new-task/add-new-task.component').then(m => m.AddNewTaskComponent), canActivate: [AuthGuard]},
//       { path: 'UploadTicket',             loadComponent: () => import('./upload-ticket/upload-ticket.component').then(m => m.UploadTicketComponent), canActivate: [AuthGuard]},
//       { path: 'UploadDocument/:MainId',   loadComponent: () => import('./upload-document/upload-document.component').then(m => m.UploadDocumentComponent), canActivate: [AuthGuard]},
//       { path: '**', redirectTo: 'unauthorized' } // fallback for unknown routes
 
//     ]
//   },
// ];
 
import {  RouterModule, Routes  } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ForgetpwdComponent } from './forgetpwd/forgetpwd.component';
import { MasterLayoutComponent } from './layout/master-layout/master-layout.component';
import { AuthGuard } from './auth.guard'; // Adjust path 
import { MenuGuard } from './menu.guard'; // Adjust path 
 

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./register/register.component').then(m => m.RegisterComponent) },
  { path: 'forgetpwd', loadComponent: () => import('./forgetpwd/forgetpwd.component').then(m => m.ForgetpwdComponent) },
 
  // 🔹 Authenticated (with Master Layout)
  {
    path: '',
    component: MasterLayoutComponent,
    children: [
      { path: 'dashboard',  loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),   canActivate: [AuthGuard]},
      { path: 'Ticket',     loadComponent: () => import('./ticket/ticket.component').then(m => m.TicketComponent),            canActivate: [AuthGuard]},
      { path: 'Contacts',   loadComponent: () => import('./contacts/contacts.component').then(m => m.ContactsComponent),      canActivate: [AuthGuard]},
      { path: 'Customers',  loadComponent: () => import('./customers/customers.component').then(m => m.CustomersComponent),   canActivate: [AuthGuard]},
      { path: 'Analytics',  loadComponent: () => import('./analytics/analytics.component').then(m => m.AnalyticsComponent),   canActivate: [AuthGuard]},
      { path: 'Profile',    loadComponent: () => import('./Profile/profile.component').then(m => m.ProfileComponent),         canActivate: [AuthGuard]},
      { path: 'ChangePwd',  loadComponent: () => import('./change-pwd/change-pwd.component').then(m => m.ChangePwdComponent), canActivate: [AuthGuard]},
     

      //=======For Admin Menu==========//
      { path: 'HQ',                     loadComponent: () => import('./hq/hq.component').then(m => m.HQComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'Teamfeeds',              loadComponent: () => import('./teamfeeds/teamfeeds.component').then(m => m.TeamfeedsComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'Ticket',                 loadComponent: () => import('./ticket/ticket.component').then(m => m.TicketComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'Agentqueue',             loadComponent: () => import('./agentqueue/agentqueue.component').then(m => m.AgentqueueComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'Teamqueue',              loadComponent: () => import('./teamqueue/teamqueue.component').then(m => m.TeamqueueComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'Customer',               loadComponent: () => import('./customer/customer.component').then(m => m.CustomerComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'Developer',              loadComponent: () => import('./developer/developer.component').then(m => m.DeveloperComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'user',                   loadComponent: () => import('./user/user.component').then(m => m.UserComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'Role',                   loadComponent: () => import('./role/role.component').then(m => m.RoleComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'MasterPriority',         loadComponent: () => import('./master-priority/master-priority.component').then(m => m.MasterPriorityComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'Taskstatus',             loadComponent: () => import('./taskstatus/taskstatus.component').then(m => m.TaskstatusComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'Taskcategory',           loadComponent: () => import('./taskcategory/taskcategory.component').then(m => m.TaskcategoryComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'Project',                loadComponent: () => import('./project/project.component').then(m => m.ProjectComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'Allticket',              loadComponent: () => import('./allticket/allticket.component').then(m => m.AllticketComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'AssignTicket',           loadComponent: () => import('./assign-ticket/assign-ticket.component').then(m => m.AssignTicketComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'CommentTicket',          loadComponent: () => import('./comment-ticket/comment-ticket.component').then(m => m.CommentTicketComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'CustomAnalytics',        loadComponent: () => import('./custom-analytics/custom-analytics.component').then(m => m.CustomAnalyticsComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'WeeklyAnalytics',        loadComponent: () => import('./weekly-analytics/weekly-analytics.component').then(m => m.WeeklyAnalyticsComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'MonthlyAnalytics',       loadComponent: () => import('./monthly-analytics/monthly-analytics.component').then(m => m.MonthlyAnalyticsComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'YearlyAnalytics',        loadComponent: () => import('./yearly-analytics/yearly-analytics.component').then(m => m.YearlyAnalyticsComponent), canActivate: [AuthGuard,MenuGuard]},
    // Add Child Component  secured routes here
      { path: 'Editprofile/:userName',    loadComponent: () => import('./editprofile/editprofile.component').then(m => m.EditprofileComponent), canActivate: [AuthGuard]},
      { path: 'viewuser/:userName',       loadComponent: () => import('./viewuser/viewuser.component').then(m => m.ViewuserComponent), canActivate: [AuthGuard]},
      { path: 'viewTask/:MainId',         loadComponent: () => import('./view-task/view-task.component').then(m => m.ViewTaskComponent), canActivate: [AuthGuard]},
      { path: 'changeTaskstatus/:MainId', loadComponent: () => import('./change-taskstatus/change-taskstatus.component').then(m => m.ChangeTaskstatusComponent), canActivate: [AuthGuard]},
      { path: 'AddcommentTask/:MainId',   loadComponent: () => import('./addcomment-task/addcomment-task.component').then(m => m.AddcommentTaskComponent), canActivate: [AuthGuard]},
      { path: 'AssignTask/:MainId',       loadComponent: () => import('./assign-task/assign-task.component').then(m => m.AssignTaskComponent), canActivate: [AuthGuard]},
      { path: 'AddNewTask',               loadComponent: () => import('./add-new-task/add-new-task.component').then(m => m.AddNewTaskComponent), canActivate: [AuthGuard]},
      { path: 'UploadTicket',             loadComponent: () => import('./upload-ticket/upload-ticket.component').then(m => m.UploadTicketComponent), canActivate: [AuthGuard]},
      { path: 'UploadDocument/:MainId',   loadComponent: () => import('./upload-document/upload-document.component').then(m => m.UploadDocumentComponent), canActivate: [AuthGuard]},
      { path: 'ProjectMapping',           loadComponent: () => import('./project-mapping/project-mapping.component').then(m => m.ProjectMappingComponent), canActivate: [AuthGuard,MenuGuard]},
      { path: 'unauthorized',             loadComponent: () => import('./unauthorized/unauthorized.component').then(m => m.UnauthorizedComponent) },
      { path: '**', redirectTo: '/unauthorized' }  // fallback for unknown routes
    ]
  },
];





 
