import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InsuranceS, Insurance } from './insurance-s';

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

describe('Insurance', () => {

  it('should calculate a 10% discount correctly', () => {

    // ARRANGE (Preparar)
    const insurance = new Insurance(
      'Ias-industries',
      'Medellin',
      new Date(2026, 11, 12),
      new Date(2027, 11, 12),
      'Insurance-car',
      true,
      100000
    );

    // ACT (Actuar)
    const result = insurance.calculateDiscount();

    // ASSERT (Verificar)
    expect(result).toBe(10000);

    const result2 = insurance.calculateFinalPrice();

    expect(result2).toBe(90000)

  });

});
