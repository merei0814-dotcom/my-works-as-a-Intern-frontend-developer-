import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Merei } from './merei';

describe('Merei', () => {
  let component: Merei;
  let fixture: ComponentFixture<Merei>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Merei],
    }).compileComponents();

    fixture = TestBed.createComponent(Merei);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
