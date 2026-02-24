import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BesoinPourAccesEcoleComponent } from './besoin-pour-acces-ecole.component';


describe('BesoinPourAccesEcoleComponent', () => {
  let component: BesoinPourAccesEcoleComponent;
  let fixture: ComponentFixture<BesoinPourAccesEcoleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BesoinPourAccesEcoleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BesoinPourAccesEcoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
