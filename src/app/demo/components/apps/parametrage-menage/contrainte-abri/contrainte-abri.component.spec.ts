import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContrainteAbriComponent } from './contrainte-abri.component';

describe('ContrainteAbriComponent', () => {
  let component: ContrainteAbriComponent;
  let fixture: ComponentFixture<ContrainteAbriComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContrainteAbriComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ContrainteAbriComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
