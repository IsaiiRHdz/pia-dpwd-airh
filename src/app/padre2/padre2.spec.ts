import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Padre2 } from './padre2';

describe('Padre2', () => {
  let component: Padre2;
  let fixture: ComponentFixture<Padre2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Padre2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Padre2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
