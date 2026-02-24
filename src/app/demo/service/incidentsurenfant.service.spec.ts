import { TestBed } from '@angular/core/testing';

import { IncidentsurenfantService } from './incidentsurenfant.service';

describe('IncidentsurenfantService', () => {
  let service: IncidentsurenfantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IncidentsurenfantService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
