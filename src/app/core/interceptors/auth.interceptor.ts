import { inject } from '@angular/core';

import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';

import { Router } from '@angular/router';

import {
  catchError,
  throwError
} from 'rxjs';


export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const router = inject(Router);

  const token = localStorage.getItem('token');


  if (!token) {
    return next(req);
  }


  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });


  return next(authReq).pipe(

    catchError((error: HttpErrorResponse) => {

      if (error.status === 401) {

        localStorage.removeItem('token');
        localStorage.removeItem('tenDangNhap');
        localStorage.removeItem('vaiTro');

        router.navigate(['/login']);
      }

      return throwError(() => error);
    })

  );
};