import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Product } from '../../../shared/models/Iproduct';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private httpClient: HttpClient = inject(HttpClient)
  

  getAllCategories():Observable<any>
  {
    return this.httpClient.get(`${environment.baseUrl}/api/v1/categories`)
  }
  getSpecificCategory(productId:string):Observable<{data:Product}>
  {
    return this.httpClient.get<{data:Product}>(`${environment.baseUrl}/api/v1/categories/${productId}`)
  }
}
