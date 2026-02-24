import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdaateMenageComponent } from './updaate-menage.component';

describe('UpdaateMenageComponent', () => {
  let component: UpdaateMenageComponent;
  let fixture: ComponentFixture<UpdaateMenageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdaateMenageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UpdaateMenageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
