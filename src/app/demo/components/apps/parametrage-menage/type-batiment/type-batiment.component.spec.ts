import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeBatimentComponent } from './type-batiment.component';

describe('TypeBatimentComponent', () => {
  let component: TypeBatimentComponent;
  let fixture: ComponentFixture<TypeBatimentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeBatimentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TypeBatimentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
