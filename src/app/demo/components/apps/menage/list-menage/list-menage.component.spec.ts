import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListMenageComponent } from './list-menage.component';

describe('ListMenageComponent', () => {
  let component: ListMenageComponent;
  let fixture: ComponentFixture<ListMenageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListMenageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListMenageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
