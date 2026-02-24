import { TestBed } from '@angular/core/testing';

import { SourceeauService } from './sourceeau.service';

describe('SourceeauService', () => {
  let service: SourceeauService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SourceeauService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
