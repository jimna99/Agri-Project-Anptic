import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SourceRevenuComponent } from './source-revenu.component';

describe('SourceRevenuComponent', () => {
  let component: SourceRevenuComponent;
  let fixture: ComponentFixture<SourceRevenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SourceRevenuComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SourceRevenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
