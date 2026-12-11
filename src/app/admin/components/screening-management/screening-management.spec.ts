import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScreeningManagement } from './screening-management';

describe('ScreeningManagement', () => {
  let component: ScreeningManagement;
  let fixture: ComponentFixture<ScreeningManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreeningManagement],
    }).compileComponents();

    fixture = TestBed.createComponent(ScreeningManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
