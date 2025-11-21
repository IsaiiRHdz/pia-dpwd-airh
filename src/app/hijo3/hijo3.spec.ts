import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hijo3 } from './hijo3';

describe('Hijo3', () => {
  let component: Hijo3;
  let fixture: ComponentFixture<Hijo3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Hijo3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hijo3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
