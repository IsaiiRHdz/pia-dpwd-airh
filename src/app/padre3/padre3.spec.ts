import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Padre3 } from './padre3';

describe('Padre3', () => {
  let component: Padre3;
  let fixture: ComponentFixture<Padre3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Padre3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Padre3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
