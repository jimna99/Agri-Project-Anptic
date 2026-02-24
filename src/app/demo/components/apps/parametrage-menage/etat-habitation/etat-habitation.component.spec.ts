import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtatHabitationComponent } from './etat-habitation.component';

describe('EtatHabitationComponent', () => {
  let component: EtatHabitationComponent;
  let fixture: ComponentFixture<EtatHabitationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtatHabitationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EtatHabitationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
