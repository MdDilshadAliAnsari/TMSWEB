import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/Task.service';
import { TaskResponseItem  } from '../model/task.model'; 
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
//import { TaskApiResponse  } from '../model/task.model'; 
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

 

@Component({
  selector: 'app-allticket',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './allticket.component.html',
  styleUrl: './allticket.component.css'
})
export class AllticketComponent implements OnInit {  
  tasks: TaskResponseItem[] = [];
  filteredtasks: TaskResponseItem[] = [];
  searchText: string = '';
  errorMessage: string = '';
  page: number = 1;
  pageSize: number = 20;
  userRole : string | null=''; 
  isLoading: boolean = true;   // loader flag
  constructor(private authService: TaskService,private router: Router,private route: ActivatedRoute) { } 

  ngOnInit() : void {  
    this.isLoading = true;   // show spinner
    this.userRole = localStorage.getItem('userRole'); 
    this.authService.loadAllTask().subscribe({
     next: (res: any) => { 
        // Adjust this line based on actual API response
        this.tasks = res.response.result || [];
        this.filteredtasks = [...this.tasks]; 
        this.isLoading = false;  // hide spinner after binding
 
      },
      error: (err) => {
       // alert(err.toString());
        this.errorMessage = 'Error fetching task data';
        setTimeout(() => this.errorMessage = '', 5000);
        this.isLoading = false;  // hide spinner after binding
      }
    });
  }


  applyFilter(): void {
    const search = this.searchText.toLowerCase();

    this.filteredtasks = this.tasks.filter(tsk =>
      Object.values(tsk).some(val =>
        typeof val === 'string' && val.toLowerCase().includes(search)
      ) ||
      Object.values(tsk.task).some(val =>
        val?.toString().toLowerCase().includes(search)
      )
    );
  }

   get pagedTasks(): TaskResponseItem[]  {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredtasks.slice(start, start + this.pageSize);
  }

  onSearchChange(): void {
    this.applyFilter();
    this.page = 1; // Reset to first page after filtering
  } 

  viewTask(mainId: number ) {   
   this.router.navigate(['/viewTask',mainId]);
  }
   
  changeStatus(mainId: number) { 
    this.router.navigate(['/changeTaskstatus',mainId]);
  }

  addComment(mainId: number) { 
    this.router.navigate(['/AddcommentTask',mainId]);
  }

  assignTask( mainId: number) { 
    this.router.navigate(['/AssignTask',mainId]);
  }
  AddNewTask() { 
    this.router.navigate(['/AddNewTask']);
  }

  UploadDocument(mainId: number) { 
    this.router.navigate(['/UploadDocument',mainId]);
  }


  AddNewTaskinExcel() { 
    this.router.navigate(['/UploadTicket']);
  }
  


  exportPdf() {
   // const doc = new jsPDF();
   const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',     // points (optional)
    format: 'a4'    // page size (optional)
  });

 // 🔹 Add header text
    doc.setFontSize(16);
    doc.text( this.pagedTasks[0].projectName+" : " +'Ticket Report', 40, 30);

    // Define columns
    const col = ["Task No.", "Proj. Name", "Desc","Cat Name","Created On","Email","status"];

    // Map rows
    const rows =  this.pagedTasks.map(item => ["#"+item.task.taskserialno,item.projectName,item.task.description,item.categoryName,item.task.createdon,item.senderEmail,item.status]);

    // Add table to PDF
    autoTable(doc, {
      head: [col],
      body: rows,
      theme: 'grid',
      startY: 40,
      styles: { fontSize: 10 }
    });

    // Save PDF
    doc.save('table-data.pdf');
  }



  exportExcel(): void {
    // const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.pagedTasks);
    //const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.pagedTasks.map(item => ["#"+item.task.taskserialno,item.projectName,item.task.description,item.categoryName,item.task.createdon,item.senderEmail,item.status]));
   // 1) Create worksheet from JSON   
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(
      this.pagedTasks.map(item => ({
        "Task No": "#" + item.task.taskserialno,
        "Project": item.projectName,
        "Description": item.task.description,
        "Category": item.categoryName,
        "Created On": item.task.createdon,
        "Sender": item.senderEmail,
        "Status": item.status
      })),
      { header: ["Task No", "Project", "Description", "Category", "Created On", "Sender", "Status"] }
    );
    // 2) Add a new row at top with the title
      XLSX.utils.sheet_add_aoa(ws, [["COPT Task Detail"]], { origin: "A1" });
      
    
      // 3) Shift headers + data down
        XLSX.utils.sheet_add_json(
          ws,
          this.pagedTasks.map(item => ({
            "Task No": "#" + item.task.taskserialno,
            "Project": item.projectName,
            "Description": item.task.description,
            "Category": item.categoryName,
            "Created On": item.task.createdon,
            "Sender": item.senderEmail,
            "Status": item.status
          })),
          { origin: "A2", skipHeader: false }
        );

// 4) Merge the title across all columns (A1 → G1)
      ws["!merges"] = [
        { s: { r: 0, c: 0 }, e: { r: 0, c: 6 } }
      ];

    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Tickets');

    const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data: Blob = new Blob([excelBuffer], { type: EXCEL_TYPE });
    saveAs(data, 'COPTtickets.xlsx');
  }
}
// 🔹 Define Excel MIME type
const EXCEL_TYPE =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';