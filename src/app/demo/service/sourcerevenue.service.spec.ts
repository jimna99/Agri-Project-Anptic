import { TestBed } from '@angular/core/testing';

import { SourcerevenueService } from './sourcerevenue.service';

describe('SourcerevenueService', () => {
  let service: SourcerevenueService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SourcerevenueService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
