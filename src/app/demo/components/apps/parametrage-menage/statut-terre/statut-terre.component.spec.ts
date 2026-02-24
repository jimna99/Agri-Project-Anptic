import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatutTerreComponent } from './statut-terre.component';

describe('StatutTerreComponent', () => {
  let component: StatutTerreComponent;
  let fixture: ComponentFixture<StatutTerreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatutTerreComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StatutTerreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
