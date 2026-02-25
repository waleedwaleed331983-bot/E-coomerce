import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrandsdeatilsComponent } from './brandsdeatils.component';

describe('BrandsdeatilsComponent', () => {
  let component: BrandsdeatilsComponent;
  let fixture: ComponentFixture<BrandsdeatilsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandsdeatilsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrandsdeatilsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
