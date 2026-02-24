import { TestBed } from '@angular/core/testing';

import { VulnearbilteindividuelleService } from './vulnearbilteindividuelle.service';

describe('VulnearbilteindividuelleService', () => {
  let service: VulnearbilteindividuelleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VulnearbilteindividuelleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
