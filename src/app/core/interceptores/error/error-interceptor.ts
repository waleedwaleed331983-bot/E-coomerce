import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastrService: ToastrService = inject(ToastrService)
  return next(req).pipe(
    catchError(function(err){
      toastrService.error(err.error.messages)
      return throwError (() => {
        return err;
      })
    })
  );
};
