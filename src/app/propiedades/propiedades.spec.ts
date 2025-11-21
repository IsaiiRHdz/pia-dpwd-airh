import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Propiedades } from './propiedades';

describe('Propiedades', () => {
  let component: Propiedades;
  let fixture: ComponentFixture<Propiedades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Propiedades]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Propiedades);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
