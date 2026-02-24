import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeConstructionComponent } from './type-construction.component';

describe('TypeConstructionComponent', () => {
  let component: TypeConstructionComponent;
  let fixture: ComponentFixture<TypeConstructionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeConstructionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TypeConstructionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
