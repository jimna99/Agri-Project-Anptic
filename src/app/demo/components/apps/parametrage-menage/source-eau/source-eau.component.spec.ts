import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SourceEauComponent } from './source-eau.component';

describe('SourceEauComponent', () => {
  let component: SourceEauComponent;
  let fixture: ComponentFixture<SourceEauComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SourceEauComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SourceEauComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
