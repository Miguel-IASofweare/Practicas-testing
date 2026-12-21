import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InsuranceS } from './insurance-s';

describe('InsuranceS', () => {
  let component: InsuranceS;
  let fixture: ComponentFixture<InsuranceS>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsuranceS],
    }).compileComponents();

    fixture = TestBed.createComponent(InsuranceS);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
