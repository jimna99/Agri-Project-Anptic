import { TestBed } from '@angular/core/testing';

import { MoyensubsistanceService } from './moyensubsistance.service';

describe('MoyensubsistanceService', () => {
  let service: MoyensubsistanceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MoyensubsistanceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
