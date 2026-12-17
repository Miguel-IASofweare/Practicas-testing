import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Testing, Sum, Subtraction, Division, Multiplication, PowerUp } from './testing';

describe('Testing', () => {
  let component: Testing;
  let fixture: ComponentFixture<Testing>;

  describe('Unit test to artitmetics operation', () => {
    describe('Sum', () => {
      it('let be Sum 2 positive numbers', () => {
        expect(Sum(5, 3)).toBe(8);
      });
      it('let be Sum 2 negative numbers', () => {
        expect(Sum(-2, -3)).toBe(-5);
      });
      it('let be Sum a positive numbers and negative numbers', () => {
        expect(Sum(3, -6)).toBe(-3);
      });
      it('let be Sum 0 correct', () => {
        expect(Sum(0, 9)).toBe(9);
      });
    });

    describe('Subtraction', () => {
      it('let be a Subtraction 2 positive numbers', () => {
        expect(Subtraction(5, 4)).toBe(1);
      });
      it('let be a Subtraction 2 negative numbers', () => {
        expect(Subtraction(-10, -8)).toBe(-2);
      });
      it('let be a Subtraction a positive number and a negative number', () => {
        expect(Subtraction(5, -5)).toBe(10);
      });
      it('let be a Subtraction a 0', () => {
        expect(Subtraction(0, 5)).toBe(-5);
      });
    });

    describe('Division', () => {
      it('Debe dividir dos números positivos', () => {
        expect(Division(10, 2)).toBe(5);
      });

      it('Debe devolver resultados decimales', () => {
        expect(Division(5, 2)).toBe(2.5);
      });

      it('Debe dividir números negativos', () => {
        expect(Division(-10, 2)).toBe(-5);
      });

      it('Debe lanzar un error al dividir entre cero', () => {
        expect(() => Division(10, 0)).toThrow("You can't divide by 0");
      });
    });

    describe('Multiplication', () => {
      it('Debe multiplicar dos números positivos', () => {
        expect(Multiplication(5, 3)).toBe(15);
      });

      it('Debe multiplicar números negativos', () => {
        expect(Multiplication(-5, -3)).toBe(15);
      });

      it('Debe multiplicar positivo por negativo', () => {
        expect(Multiplication(5, -3)).toBe(-15);
      });

      it('Debe multiplicar por cero', () => {
        expect(Multiplication(5, 0)).toBe(0);
      });
    });

    describe('PowerUp', () => {
      it('Debe elevar un número al cuadrado', () => {
        expect(PowerUp(5, 2)).toBe(25);
      });

      it('Debe elevar un número al cubo', () => {
        expect(PowerUp(2, 3)).toBe(8);
      });

      it('Debe devolver uno cuando el exponente es cero', () => {
        expect(PowerUp(5, 0)).toBe(1);
      });

      it('Debe calcular potencias de números negativos', () => {
        expect(PowerUp(-2, 3)).toBe(-8);
      });
    });
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testing],
    }).compileComponents();

    fixture = TestBed.createComponent(Testing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
