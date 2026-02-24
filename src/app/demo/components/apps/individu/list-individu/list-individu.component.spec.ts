import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListIndividuComponent } from './list-individu.component';

describe('ListIndividuComponent', () => {
  let component: ListIndividuComponent;
  let fixture: ComponentFixture<ListIndividuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListIndividuComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListIndividuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
