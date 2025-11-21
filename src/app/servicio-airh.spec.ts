import { TestBed } from '@angular/core/testing';

import { ServicioAIRH } from './servicio-airh';

describe('ServicioAIRH', () => {
  let service: ServicioAIRH;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicioAIRH);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
