import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const publicInterceptor: HttpInterceptorFn = (req, next) => {

  const router = inject(Router)

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.log(error)
      if (error.status === 401 || error.status === 403) {
        router.navigate(['/se-connecter'])
      }
      return throwError(() => error)
    })
  );
};
