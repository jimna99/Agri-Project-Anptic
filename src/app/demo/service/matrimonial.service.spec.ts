import { TestBed } from '@angular/core/testing';

import { MatrimonialService } from './matrimonial.service';

describe('MatrimonialService', () => {
  let service: MatrimonialService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MatrimonialService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
