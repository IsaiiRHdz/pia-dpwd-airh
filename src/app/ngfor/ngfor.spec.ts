import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ngfor } from './ngfor';

describe('Ngfor', () => {
  let component: Ngfor;
  let fixture: ComponentFixture<Ngfor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Ngfor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ngfor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
