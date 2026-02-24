import { TestBed } from '@angular/core/testing';

import { CategoriepdiService } from './categoriepdi.service';

describe('CategoriepdiService', () => {
  let service: CategoriepdiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CategoriepdiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
