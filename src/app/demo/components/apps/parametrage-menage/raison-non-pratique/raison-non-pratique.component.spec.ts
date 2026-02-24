import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RaisonNonPratiqueComponent } from './raison-non-pratique.component';



describe('RaisonNonPratiqueComponent', () => {
  let component: RaisonNonPratiqueComponent;
  let fixture: ComponentFixture<RaisonNonPratiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaisonNonPratiqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RaisonNonPratiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
