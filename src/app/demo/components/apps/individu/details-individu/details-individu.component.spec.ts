import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsIndividuComponent } from './details-individu.component';

describe('DetailsIndividuComponent', () => {
  let component: DetailsIndividuComponent;
  let fixture: ComponentFixture<DetailsIndividuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsIndividuComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailsIndividuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
