  
import { Component } from '@angular/core';
import { FormControl,ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SharedDataService } from '../../services/shared-data.service';
import { SharedValue } from '../../services/shared-data.service'; 

@Component({
  selector: 'app-parameter-months',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './parameter-months.component.html',
  styleUrl: './parameter-months.component.css'
})
export class ParameterMonthsComponent {
  selectoption   :number=1;
 
  options = [
    { id: 'opt1', label: 'Month 1', value: '1' },
    { id: 'opt2', label: 'Month 2', value: '2' },
    { id: 'opt3', label: 'Month 3', value: '3' },
    { id: 'opt4', label: 'Month 4', value: '4' },
    { id: 'opt5', label: 'Month 5', value: '5' },
    { id: 'opt6', label: 'Month 6', value: '6' },
    { id: 'opt7', label: 'Month 7', value: '7' },
    { id: 'opt8', label: 'Month 8', value: '8' },
    { id: 'opt9', label: 'Month9', value: '9' },
    { id: 'opt10', label: 'Month 10', value: '10' },
    { id: 'opt11', label: 'Month 11', value: '11' },
    
  ];

  control = new FormControl('1'); // default value 
  selected = '1'; // default selected (optional)
 
   

  onChange(value: string) { 
    console.log('selected (ngModel):', value); 
   
  }
  // constructor(private sharedService: SharedDataService) {
  //   this.control.valueChanges.subscribe(v => {
  
  //     if (v !== null) {
  //       // ✅ Convert string to number before storing
  //       this.selectoption = Number(v);  
  //       this.sendValue(v);
       
  //     }
  //     console.log('selected (reactive):', v);
  //   });
  // }


  constructor(private sharedService: SharedDataService) {
    this.control.valueChanges.subscribe((v: string | number | null) => {
      if (v !== null) {
        const numVal = Number(v);      // numeric version
        const strVal = v.toString();   // string version
  
        this.selectoption = numVal;
  
        // ✅ send to SharedDataService with both value & type
        this.sharedService.updateValue({
          value: strVal,
          type: 'Month'   // or 'Week'/'Month' etc. (you decide here)
        });
  
        console.log('selected (reactive):', v);
      }
    });
  }
  submit() { 
    console.log('form value:', this.control.value);
  }
  // sendValue(ParamVal: string) { 
  //   this.sharedService.updateDayValue(Number(ParamVal));
  // }


  // ngOnInit(): void {
  //   this.selectoption = 1; // ✅ Default value 
  //   const val= this.selectoption;
  //   this.sendValue(val.toString());
  //   }
  
  ngOnInit(): void {
    this.selectoption = 1; // ✅ Default value 
    const val= this.selectoption;
    this.sendValue(val.toString());
    }


  sendValue(paramVal: string) {
    const newValue: SharedValue = {
      value: paramVal,
      type: 'Month'   // ✅ must match 'Day' | 'Week' | 'Month'
    };
  
    this.sharedService.updateValue(newValue)
  }
  }
 
