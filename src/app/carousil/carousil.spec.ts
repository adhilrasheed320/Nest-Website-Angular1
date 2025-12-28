import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Carousil } from './carousil';

describe('Carousil', () => {
  let component: Carousil;
  let fixture: ComponentFixture<Carousil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Carousil]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Carousil);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
