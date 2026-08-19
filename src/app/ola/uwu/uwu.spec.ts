import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Uwu } from './uwu';

describe('Uwu', () => {
  let component: Uwu;
  let fixture: ComponentFixture<Uwu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Uwu],
    }).compileComponents();

    fixture = TestBed.createComponent(Uwu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
