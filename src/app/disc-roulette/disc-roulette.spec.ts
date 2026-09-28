import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiscRoulette } from './disc-roulette';

describe('DiscRoulette', () => {
  let component: DiscRoulette;
  let fixture: ComponentFixture<DiscRoulette>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiscRoulette]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiscRoulette);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
