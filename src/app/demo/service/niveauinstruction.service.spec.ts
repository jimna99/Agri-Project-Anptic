import { TestBed } from '@angular/core/testing';

import { NiveauinstructionService } from './niveauinstruction.service';

describe('NiveauinstructionService', () => {
  let service: NiveauinstructionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NiveauinstructionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
