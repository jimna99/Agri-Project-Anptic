import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CategoriePdiComponent } from './categorie-pdi.component';



describe('CategoriePdiComponent', () => {
  let component: CategoriePdiComponent;
  let fixture: ComponentFixture<CategoriePdiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriePdiComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CategoriePdiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
