import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoryData, CategoryResponse } from '../../../shared/models/ICategory/icategory';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  http: HttpClient = inject(HttpClient);

  getAllCategories(): Observable<CategoryResponse> {
    return this.http.get<CategoryResponse>(`${environment.baseUrl}/api/v1/categories`)
  }

  getSpecificCategory(id: string): Observable<{ data: CategoryData }> {
    return this.http.get<{ data: CategoryData }>(`${environment.baseUrl}/api/v1/categories/${id}`)
  }

}
