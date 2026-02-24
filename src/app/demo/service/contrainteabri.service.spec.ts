import { TestBed } from '@angular/core/testing';

import { ContrainteabriService } from './contrainteabri.service';

describe('ContrainteabriService', () => {
  let service: ContrainteabriService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContrainteabriService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
