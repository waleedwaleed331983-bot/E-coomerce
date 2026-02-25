import { HttpInterceptorFn } from '@angular/common/http';
import { CheckplateformService } from '../../../shared/services/checkplateform/checkplateform.service';
import { inject } from '@angular/core';

export const setHeaderInterceptor: HttpInterceptorFn = (req, next) => {

  const check: CheckplateformService = inject(CheckplateformService)
  if (req.url.includes('wishlist') || req.url.includes('cart') || req.url.includes('orders')) {
    if (check.chekIsPlateFormBrowser()) {
      req = req.clone({
        headers: req.headers.set('token', localStorage.getItem('userToken') || '')
      })
    }

  }

  return next(req);
};
