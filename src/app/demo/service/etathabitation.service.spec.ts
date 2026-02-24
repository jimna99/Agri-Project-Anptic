import { TestBed } from '@angular/core/testing';

import { EtathabitationService } from './etathabitation.service';

describe('EtathabitationService', () => {
  let service: EtathabitationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EtathabitationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
