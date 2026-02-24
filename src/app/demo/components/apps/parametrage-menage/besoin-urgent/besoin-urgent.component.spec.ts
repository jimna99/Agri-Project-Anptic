import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BesoinUrgentComponent } from './besoin-urgent.component';



describe('BesoinUrgentComponent', () => {
  let component: BesoinUrgentComponent;
  let fixture: ComponentFixture<BesoinUrgentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BesoinUrgentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BesoinUrgentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
