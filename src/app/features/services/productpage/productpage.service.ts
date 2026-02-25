import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { IProductpage, ProductData } from '../../../shared/models/Iproductpage/iproductpage';

@Injectable({
  providedIn: 'root',
})
export class ProductpageService {
  http: HttpClient = inject(HttpClient);

  getAllProducts(): Observable<IProductpage> {
    return this.http.get<IProductpage>(`${environment.baseUrl}/api/v1/products`)
  }

  getSpecificProduct(productId: string):Observable<{data: ProductData}> {
    return this.http.get<{data: ProductData}>(`${environment.baseUrl}/api/v1/products/${productId}`)
  }

}
