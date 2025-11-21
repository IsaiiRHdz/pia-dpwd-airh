import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Plantilla2 } from './plantilla2';

describe('Plantilla2', () => {
  let component: Plantilla2;
  let fixture: ComponentFixture<Plantilla2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Plantilla2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Plantilla2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
