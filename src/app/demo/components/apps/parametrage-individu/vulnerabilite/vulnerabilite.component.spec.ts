import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VulnerabiliteComponent } from './vulnerabilite.component';



describe('VulnerabiliteComponent', () => {
  let component: VulnerabiliteComponent;
  let fixture: ComponentFixture<VulnerabiliteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VulnerabiliteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VulnerabiliteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
