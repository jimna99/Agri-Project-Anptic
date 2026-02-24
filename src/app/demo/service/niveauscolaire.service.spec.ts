import { TestBed } from '@angular/core/testing';

import { NiveauscolaireService } from './niveauscolaire.service';

describe('NiveauscolaireService', () => {
  let service: NiveauscolaireService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NiveauscolaireService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
