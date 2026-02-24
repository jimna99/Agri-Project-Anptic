import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LienMenageComponent } from './lien-menage.component';

describe('LienMenageComponent', () => {
  let component: LienMenageComponent;
  let fixture: ComponentFixture<LienMenageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LienMenageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LienMenageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
