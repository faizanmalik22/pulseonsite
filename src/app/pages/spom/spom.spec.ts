import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Spom } from './spom';

describe('Spom', () => {
  let component: Spom;
  let fixture: ComponentFixture<Spom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Spom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Spom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
