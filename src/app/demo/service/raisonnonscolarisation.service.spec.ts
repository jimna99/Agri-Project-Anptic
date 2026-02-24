import { TestBed } from '@angular/core/testing';

import { RaisonnonscolarisationService } from './raisonnonscolarisation.service';

describe('RaisonnonscolarisationService', () => {
  let service: RaisonnonscolarisationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RaisonnonscolarisationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
