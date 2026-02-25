import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AllBrandsResponse, BrandsData } from '../../../shared/models/Brands/brands-page';
import { environment } from '../../../environments/environment';
import { env } from 'process';

@Injectable({
  providedIn: 'root',
})
export class BrandspageService {
  http: HttpClient = inject(HttpClient);

  getAllBrands(): Observable<AllBrandsResponse> {
    return this.http.get<AllBrandsResponse>(`${environment.baseUrl}/api/v1/brands`)
  }

  getSpecificBrand(brandId: string): Observable<{ data: BrandsData }> {
    return this.http.get<{ data: BrandsData }>(`${environment.baseUrl}/api/v1/brands/${brandId}`)
  }

}
