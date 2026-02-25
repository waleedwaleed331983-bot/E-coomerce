import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { forgetPasswordData, logInData, resetCodeData, resetNewPasswordData, signUpData } from '../../../shared/models/data';
import {  Observable } from 'rxjs';
import { jwtDecode, JwtPayload } from 'jwt-decode'
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { OrderService } from '../../../features/services/order/order.service';
interface payload {
  id: string
  iat: string
  exp: string
}
@Injectable({
  providedIn: 'root',
})
export class AuthService {

  orderService: OrderService = inject(OrderService)

  userData: WritableSignal<any> = signal<any>(null)
  router:Router = inject(Router)

  constructor(private httpclient: HttpClient , @Inject(PLATFORM_ID)private ID:object) {
    if (isPlatformBrowser(ID)) {
      if (localStorage.getItem('userToken') != null) {
        this.decodeUserData()
      }
    }

  }

  signUp(data: signUpData): Observable<any> {
    return this.httpclient.post(`${environment.baseUrl}/api/v1/auth/signup`, data)
  }
  logIn(data: logInData): Observable<any> {
    return this.httpclient.post(`${environment.baseUrl}/api/v1/auth/signin`, data)
  }

  decodeUserData() {
    const token = localStorage.getItem('userToken')!;
    const decode = jwtDecode(token)
    this.userData.set(decode)
    console.log(this.userData().id)
    return this.userData().id;
;

  }


  logOut(){
    localStorage.removeItem('userToken')
    this.userData.set(null)
    this.router.navigate(['login'])
  }

  forgetPassword(data:forgetPasswordData):Observable<any>
  {
    return this.httpclient.post(`${environment.baseUrl}/api/v1/auth/forgotPasswords` , data)
  }
  virifyResetCode(data:resetCodeData):Observable<any>
  {
    return this.httpclient.post(`${environment.baseUrl}/api/v1/auth/verifyResetCode` , data)
  }
  resetNewPassword(data:resetNewPasswordData):Observable<any>
  {
    return this.httpclient.put(`${environment.baseUrl}/api/v1/auth/resetPassword` , data)
  }

}
