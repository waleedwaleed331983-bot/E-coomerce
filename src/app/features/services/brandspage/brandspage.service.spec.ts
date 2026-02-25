import { TestBed } from '@angular/core/testing';

import { BrandspageService } from './brandspage.service';

describe('BrandspageService', () => {
  let service: BrandspageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BrandspageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
