import { TestBed } from '@angular/core/testing';

import { AccessecoleService } from './accessecole.service';

describe('AccessecoleService', () => {
  let service: AccessecoleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AccessecoleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
