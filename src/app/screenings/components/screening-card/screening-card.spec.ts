import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScreeningCard } from './screening-card';

describe('ScreeningCard', () => {
  let component: ScreeningCard;
  let fixture: ComponentFixture<ScreeningCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreeningCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ScreeningCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
