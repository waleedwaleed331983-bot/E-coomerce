import { CheckplateformService } from './../../../shared/services/checkplateform/checkplateform.service';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CartService } from '../cart/cart.service';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  http: HttpClient = inject(HttpClient)
  check: CheckplateformService = inject(CheckplateformService);
  cartService: CartService = inject(CartService);

  constructor() {
    if (this.check.chekIsPlateFormBrowser()) {
      this.cartService.getLoggedUserCart().subscribe({
        next: res => {
          console.log(res);

        }
      })
    }
  }

  creatCashOrder(productId: string, data: IData): Observable<any> {
    return this.http.post(`${environment.baseUrl}/api/v1/orders/${productId}`, data, {
      headers: {
        token: localStorage.getItem('userToken') ?? ''
      }
    })
  }


  checkOutSession(data: ShippingAddress , cartId:string): Observable<Res>{
    return this.http.post<Res>(`${environment.baseUrl}/api/v1/orders/checkout-session/${cartId}?url=${environment.domain}` , data , {
      headers: { 
        token: localStorage.getItem('userToken') ?? ''
      }
    })
  }

  getUserOrders(userId: string): Observable<any> {
    return this.http.get(`${environment.baseUrl}/api/v1/orders/user/${userId}`)
  }

}


export interface Res {
  status: string
  session: Session
}

export interface Session {
  url: string
  success_url: string
  cancel_url: string
}




export interface IData {
  shippingAddress: ShippingAddress
}

export interface ShippingAddress {
  details: string
  phone: string
  city: string
}
