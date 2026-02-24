import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClasseFrequenteComponent } from './classe-frequente.component';



describe('ClasseFrequenteComponent', () => {
  let component: ClasseFrequenteComponent;
  let fixture: ComponentFixture<ClasseFrequenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClasseFrequenteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ClasseFrequenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
