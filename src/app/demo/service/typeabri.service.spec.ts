import { TestBed } from '@angular/core/testing';

import { TypeabriService } from './typeabri.service';

describe('TypeabriService', () => {
  let service: TypeabriService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TypeabriService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
