import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeAbriComponent } from './type-abri.component';

describe('TypeAbriComponent', () => {
  let component: TypeAbriComponent;
  let fixture: ComponentFixture<TypeAbriComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeAbriComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TypeAbriComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
