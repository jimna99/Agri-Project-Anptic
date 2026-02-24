import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VulnearbiliteIndividuelleComponent } from './vulnearbilite-individuelle.component';

describe('VulnearbiliteIndividuelleComponent', () => {
  let component: VulnearbiliteIndividuelleComponent;
  let fixture: ComponentFixture<VulnearbiliteIndividuelleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VulnearbiliteIndividuelleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VulnearbiliteIndividuelleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
