import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoyenSubsistanceComponent } from './moyen-subsistance.component';

describe('MoyenSubsistanceComponent', () => {
  let component: MoyenSubsistanceComponent;
  let fixture: ComponentFixture<MoyenSubsistanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoyenSubsistanceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MoyenSubsistanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
