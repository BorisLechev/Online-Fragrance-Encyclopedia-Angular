import { TestBed } from '@angular/core/testing';

import { FragranceService } from './fragrance.service';

describe('FragranceService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: FragranceService = TestBed.get(FragranceService);
    expect(service).toBeTruthy();
  });
});
