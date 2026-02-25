import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import {  WishResponse } from '../../../shared/models/Iwish';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  httpClient: HttpClient = inject(HttpClient);

  addProductToWishList(productId: string):Observable<any>
  {
    return this.httpClient.post(`${environment.baseUrl}/api/v1/wishlist`, {
      productId
    },
    {
      headers: {
        token: localStorage.getItem('userToken') ?? ''
      }
    }
  )
  }
  getLoggedUserWishList():Observable<any>
  {
    return this.httpClient.get(`${environment.baseUrl}/api/v1/wishlist` , {
      headers: {
        token: localStorage.getItem('userToken') ?? ''
      }
    })
  }
  removeProductFromWishList(productId: string):Observable<any>{
    return this.httpClient.delete(`${environment.baseUrl}/api/v1/wishlist/${productId}` , {
      headers: {
        token: localStorage.getItem('userToken')!
      }
    })
  }
}
