import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NiveauInstructionComponent } from './niveau-instruction.component';



describe('NiveauInstructionComponent', () => {
  let component: NiveauInstructionComponent;
  let fixture: ComponentFixture<NiveauInstructionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NiveauInstructionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NiveauInstructionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
