import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// ✅ Export so it can be used in components
export interface SharedValue {
  value: string;
  type: string;
}

@Injectable({ providedIn: 'root' })
export class SharedDataService {
  // ✅ BehaviorSubject stores both value + type
  private valueSource = new BehaviorSubject<SharedValue>({ value: '0', type: '' });
  currentValue$ = this.valueSource.asObservable();

  // ✅ Corrected method: pass SharedValue as parameter
  updateValue(newValue: SharedValue) {
    this.valueSource.next(newValue);
  } 
}



// export class SharedDataService {
//   private valueSource = new BehaviorSubject<number>(0);
//   currentValue$ = this.valueSource.asObservable();

//   updateDayValue(val: number) { 
//     this.valueSource.next(val);
//   }
// }
 