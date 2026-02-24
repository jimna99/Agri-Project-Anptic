import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatutMatrimonialeComponent } from './statut-matrimoniale.component';

describe('StatutMatrimonialeComponent', () => {
  let component: StatutMatrimonialeComponent;
  let fixture: ComponentFixture<StatutMatrimonialeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatutMatrimonialeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StatutMatrimonialeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
