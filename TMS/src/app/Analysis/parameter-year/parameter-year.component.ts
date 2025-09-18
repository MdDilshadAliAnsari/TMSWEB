import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormControl,ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedDataService } from '../../services/shared-data.service';
import { SharedValue } from '../../services/shared-data.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-parameter-year',
  standalone: true,
  imports: [CommonModule,FormsModule, ReactiveFormsModule],
  templateUrl: './parameter-year.component.html',
  styleUrl: './parameter-year.component.css'
})
export class ParameterYearComponent  implements OnInit, OnDestroy {
  selectoption   :number=1;
  subscription?: Subscription;
  options = [
    { id: 'opt1', label: 'Year 1', value: '1' },
    { id: 'opt2', label: 'Year 2', value: '2' },
    { id: 'opt3', label: 'Year 3', value: '3' }, 
  ];

  control = new FormControl('1'); // default value 
  selected = '1'; // default selected (optional)
 
   

  onChange(value: string) { 
    console.log('selected (ngModel):', value); 
   // ✅ send to SharedDataService with both value & type
      this.sharedService.updateValue({
        value: value,
        type: 'Year'   // or 'Week'/'Month' etc. (you decide here)
      });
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
          type: 'Year'   // or 'Week'/'Month' etc. (you decide here)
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

    ngOnDestroy(): void {
      this.subscription?.unsubscribe();
    }
  sendValue(paramVal: string) {
    const newValue: SharedValue = {
      value: paramVal,
      type: 'Year'   // ✅ must match 'Day' | 'Week' | 'Month'
    };
  
    this.sharedService.updateValue(newValue)
  }
  }
 
