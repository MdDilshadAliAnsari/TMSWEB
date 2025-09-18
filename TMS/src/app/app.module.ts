import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './auth.interceptor';
 
@NgModule({
    declarations: [
      AppComponent, 
      LoginComponent 
      ],
      imports: [
        BrowserModule,
        RouterModule 
       
      ],
      providers: [
        {
          provide: HTTP_INTERCEPTORS,
          useClass: AuthInterceptor,
          multi: true
        }
      ],
      bootstrap: [AppComponent]
 
  })
  export class AppModule { 

    constructor(private router: RouterModule) {}
  }