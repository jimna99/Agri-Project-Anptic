import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UptadeIndividuComponent } from './uptade-individu.component';

describe('UptadeIndividuComponent', () => {
  let component: UptadeIndividuComponent;
  let fixture: ComponentFixture<UptadeIndividuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UptadeIndividuComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UptadeIndividuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
