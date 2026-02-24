import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DifficulteAccesSoinComponent } from './difficulte-acces-soin.component';

describe('DifficulteAccesSoinComponent', () => {
  let component: DifficulteAccesSoinComponent;
  let fixture: ComponentFixture<DifficulteAccesSoinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DifficulteAccesSoinComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DifficulteAccesSoinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
