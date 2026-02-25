import { CheckplateformService } from './../../../shared/services/checkplateform/checkplateform.service';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartResponse } from '../../../shared/models/ICart';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  httpClient: HttpClient = inject(HttpClient);
  NumOfCartItems: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  checkplateformService: CheckplateformService = inject(CheckplateformService);
  constructor() {
    if (this.checkplateformService.chekIsPlateFormBrowser()) {
      this.getLoggedUserCart().subscribe({
        next: res => {
          this.NumOfCartItems.next(res.numOfCartItems);
          console.log(this.NumOfCartItems.getValue());
        }
      })
    }
  }
  addProductToCart(productId: string): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}/api/v1/cart`,
      { productId }
    )
  }
  getLoggedUserCart(): Observable<CartResponse> {
    return this.httpClient.get<CartResponse>(`${environment.baseUrl}/api/v1/cart`, {
      headers: {
        token: localStorage.getItem('userToken')!
      }
    })
  }
  updateProductCartCount(productId: string, count: string): Observable<CartResponse> {
    return this.httpClient.put<CartResponse>(`${environment.baseUrl}/api/v1/cart/${productId}`,
      {
        count
      },
      {
        headers: {
          token: localStorage.getItem('userToken')!
        }
      })
  }
  removeSpecificProductFromCart(productId: string): Observable<CartResponse> {
    return this.httpClient.delete<CartResponse>(`${environment.baseUrl}/api/v1/cart/${productId}`, {
      headers: {
        token: localStorage.getItem('userToken')!
      }
    })
  }
  clearUserCart(): Observable<any> {
    return this.httpClient.delete(`${environment.baseUrl}/api/v1/cart`, {
      headers: {
        token: localStorage.getItem('userToken')!
      }
    })
  }
}
