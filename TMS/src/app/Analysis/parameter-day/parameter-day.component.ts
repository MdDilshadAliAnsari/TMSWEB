import { Component } from '@angular/core';
import { FormControl,ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SharedDataService } from '../../services/shared-data.service';
import { SharedValue } from '../../services/shared-data.service';
@Component({
  selector: 'app-parameter-day',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './parameter-day.component.html',
  styleUrl: './parameter-day.component.css'
})
export class ParameterDayComponent {
  selectoption   :number=1;
 
  options = [
    { id: 'opt1', label: 'Day 1', value: '1' },
    { id: 'opt2', label: 'Day 2', value: '2' },
    { id: 'opt3', label: 'Day 3', value: '3' },
    { id: 'opt4', label: 'Day 4', value: '4' },
    { id: 'opt5', label: 'Day 5', value: '5' },
    { id: 'opt6', label: 'Day 6', value: '6' },
  ];

  control = new FormControl('1'); // default value 
  selected = '1'; // default selected (optional)
 
  
  onChange(value: string) { 
    console.log('selected (ngModel):', value);  
  }
  constructor(private sharedService: SharedDataService) { 
    this.control.valueChanges.subscribe((v: string | number | null) => {
      if (v !== null) {
        const numVal = (v);      // numeric version
        const strVal = v.toString();   // string version  
        this.selectoption = Number(numVal); 
        // ✅ send to SharedDataService with both value & type
        this.sharedService.updateValue({
          value: strVal,
          type: 'Day'   // or 'Week'/'Month' etc. (you decide here)
        });
        console.log('selected (reactive):', v);
      }
    });
  }
  
  

  submit() { 
    console.log('form value:', this.control.value);
    const val=Number(this.control.value); 
    this.sendValue(val.toString());
  }
  // sendValue(ParamVal: string) { 
  //   this.sharedService.updateDayValue(Number(ParamVal));
  // }

  // sendValue(paramVal: string) { 
  //   this.sharedService.updateValue(paramVal, 'Day');
  // }
  sendValue(paramVal: string) {
    this.sharedService.updateValue({
      value: paramVal,
      type: 'Day'
    });
  }

  ngOnInit(): void {
    this.selectoption = 1; // ✅ Default value 
    const val= this.selectoption;
    this.sendValue(val.toString());
    }
  
    
  }
 
