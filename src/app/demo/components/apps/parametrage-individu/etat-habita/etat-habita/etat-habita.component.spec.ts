import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtatHabitaComponent } from './etat-habita.component';

describe('EtatHabitaComponent', () => {
  let component: EtatHabitaComponent;
  let fixture: ComponentFixture<EtatHabitaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtatHabitaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EtatHabitaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
