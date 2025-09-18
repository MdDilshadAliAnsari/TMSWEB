  
import { Component, Type , OnInit, OnDestroy} from '@angular/core';
import { FormControl,ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedDataService } from '../../services/shared-data.service';
import { SharedValue } from '../../services/shared-data.service';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Subscription } from 'rxjs';
 
@Component({
  selector: 'app-parametercustom',
  standalone: true,
  imports: [CommonModule,FormsModule, ReactiveFormsModule],
  templateUrl: './parametercustom.component.html',
  styleUrl: './parametercustom.component.css'
})
export class ParametercustomComponent implements OnInit, OnDestroy{
  control = new FormControl('Custom'); // default value 
  selectoption :any; 
  dateForm!: FormGroup;
  subscription?: Subscription;

  constructor(private sharedService: SharedDataService,private fb: FormBuilder) {
    this.control.valueChanges.subscribe((v: string | number | null) => {
      if (v !== null) {
        const numVal = Number(v);      // numeric version
        const strVal = v.toString();   // string version
  
        this.selectoption = numVal;
  
        // ✅ send to SharedDataService with both value & type
        this.sharedService.updateValue({
          value: strVal,
          type: 'Custom'   // or 'Week'/'Month' etc. (you decide here)
          
        });
        console.log('selected (reactive):', v);
    
      }
    });
  }

  // private formatDate(date: Date): string {
  //   const year = date.getFullYear();
  //   const month = ('0' + (date.getMonth() + 1)).slice(-2);
  //   const day = ('0' + date.getDate()).slice(-2);
  //   return `${year}-${month}-${day}`;
  // }

  onSubmit(): void {
    if (this.dateForm.valid) {
      const fromDate = this.dateForm.get('fromDate')?.value;
      const toDate = this.dateForm.get('toDate')?.value;
  
      console.log("From Date:", fromDate);
      console.log("To Date:", toDate);
  
      // call your service or function here
      this.sendValue(`${fromDate}=${toDate}`);
    }
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
  ngOnInit(): void {
      // today
  const today = new Date();

  // clone and subtract 5 years
  const fiveYearsAgo = new Date(today);
  fiveYearsAgo.setFullYear(today.getFullYear() - 3);

  // format as yyyy-MM-dd
  const todayStr = today.toISOString().substring(0, 10);
  const fromDateStr = fiveYearsAgo.toISOString().substring(0, 10);

  // build form with range
  this.dateForm = this.fb.group({
    fromDate: [fromDateStr],
    toDate: [todayStr]
  }); 
    
   // ✅ Get values from the form controls
    const fromDate = this.dateForm.get('fromDate')?.value;
    const toDate = this.dateForm.get('toDate')?.value;

// ✅ Build your string
    this.selectoption = `${fromDate}=${toDate}`; 
    const val= this.selectoption; 
    this.sendValue(val.toString());
    
    }


  sendValue(paramVal: string) {
    const newValue: SharedValue = {
      value: paramVal,
      type: 'Custom'   // ✅ must match 'Day' | 'Week' | 'Month'
    };
  
    this.sharedService.updateValue(newValue)
  }

  submitDates() { 
   // ✅ Get values from the form controls
    const fromDate = this.dateForm.get('fromDate')?.value;
    const toDate = this.dateForm.get('toDate')?.value;

// ✅ Build your string
    this.selectoption = `${fromDate}=${toDate}`; 
    const val= this.selectoption;  
    this.sendValue(val.toString());
  }
}
