import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriePersonneComponent } from './categorie-personne.component';

describe('CategoriePersonneComponent', () => {
  let component: CategoriePersonneComponent;
  let fixture: ComponentFixture<CategoriePersonneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriePersonneComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CategoriePersonneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
