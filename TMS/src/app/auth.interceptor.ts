import { Injectable } from '@angular/core';
import { HttpInterceptor,HttpRequest,HttpHandler,HttpEvent,HttpErrorResponse} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError,finalize  } from 'rxjs/operators';
import { Router } from '@angular/router'; 
import { LoadingService } from './services/loading.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private router: Router,private loader: LoadingService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // show waiting part
    this.loader.show();
    // Get token
    const token = localStorage.getItem('token');

    // Clone request and set Authorization header if token exists
    let authReq = req;
    if (token) {
      authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    // Handle request and catch errors
    return next.handle(authReq).pipe( 
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // Token expired or invalid
          localStorage.removeItem('token');
          this.router.navigate(['/login']);
        }
        return throwError(() => error);
      }),
        finalize(() => {
      // Always hide loader regardless of success/error
      this.loader.hide();
    })
    );
  }
}
