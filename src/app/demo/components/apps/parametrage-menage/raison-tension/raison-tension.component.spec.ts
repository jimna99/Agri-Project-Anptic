import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RaisonTensionComponent } from './raison-tension.component';

describe('RaisonTensionComponent', () => {
  let component: RaisonTensionComponent;
  let fixture: ComponentFixture<RaisonTensionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaisonTensionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RaisonTensionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
