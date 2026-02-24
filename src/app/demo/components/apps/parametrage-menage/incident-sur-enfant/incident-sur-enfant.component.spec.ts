import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncidentSurEnfantComponent } from './incident-sur-enfant.component';

describe('IncidentSurEnfantComponent', () => {
  let component: IncidentSurEnfantComponent;
  let fixture: ComponentFixture<IncidentSurEnfantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncidentSurEnfantComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IncidentSurEnfantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
