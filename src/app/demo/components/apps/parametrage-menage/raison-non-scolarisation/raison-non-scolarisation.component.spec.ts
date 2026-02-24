import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RaisonNonScolarisationComponent } from './raison-non-scolarisation.component';

describe('RaisonNonScolarisationComponent', () => {
  let component: RaisonNonScolarisationComponent;
  let fixture: ComponentFixture<RaisonNonScolarisationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaisonNonScolarisationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RaisonNonScolarisationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
