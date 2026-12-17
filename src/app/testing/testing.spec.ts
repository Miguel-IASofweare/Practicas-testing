import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Testing, Sum, Subtraction, Division, Multiplication, PowerUp } from './testing';

/**
 * Unit tests for arithmetic operations and the Testing component.
 */
describe('Testing', () => {
  let component: Testing;
  let fixture: ComponentFixture<Testing>;

  /**
   * Tests basic arithmetic operations.
   */
  describe('Unit tests for arithmetic operations', () => {
    /**
     * Tests the addition of different numbers.
     */
    describe('Sum', () => {
      it('should add two positive numbers', () => {
        expect(Sum(5, 3)).toBe(8);
      });

      it('should add two negative numbers', () => {
        expect(Sum(-2, -3)).toBe(-5);
      });

      it('should add a positive and a negative number', () => {
        expect(Sum(3, -6)).toBe(-3);
      });

      it('should add zero correctly', () => {
        expect(Sum(0, 9)).toBe(9);
      });
    });

    /**
     * Tests the subtraction of different numbers.
     */
    describe('Subtraction', () => {
      it('should subtract two positive numbers', () => {
        expect(Subtraction(5, 4)).toBe(1);
      });

      it('should subtract two negative numbers', () => {
        expect(Subtraction(-10, -8)).toBe(-2);
      });

      it('should subtract a negative number from a positive number', () => {
        expect(Subtraction(5, -5)).toBe(10);
      });

      it('should subtract a number from zero', () => {
        expect(Subtraction(0, 5)).toBe(-5);
      });
    });

    /**
     * Tests division and division by zero.
     */
    describe('Division', () => {
      it('should divide two positive numbers', () => {
        expect(Division(10, 2)).toBe(5);
      });

      it('should return decimal results', () => {
        expect(Division(5, 2)).toBe(2.5);
      });

      it('should divide negative numbers', () => {
        expect(Division(-10, 2)).toBe(-5);
      });

      it('should throw an error when dividing by zero', () => {
        expect(() => Division(10, 0)).toThrow("You can't divide by 0");
      });
    });

    /**
     * Tests multiplication with positive, negative and zero values.
     */
    describe('Multiplication', () => {
      it('should multiply two positive numbers', () => {
        expect(Multiplication(5, 3)).toBe(15);
      });

      it('should multiply two negative numbers', () => {
        expect(Multiplication(-5, -3)).toBe(15);
      });

      it('should multiply a positive and a negative number', () => {
        expect(Multiplication(5, -3)).toBe(-15);
      });

      it('should multiply a number by zero', () => {
        expect(Multiplication(5, 0)).toBe(0);
      });
    });

    /**
     * Tests exponentiation with different bases and exponents.
     */
    describe('PowerUp', () => {
      it('should calculate the square of a number', () => {
        expect(PowerUp(5, 2)).toBe(25);
      });

      it('should calculate the cube of a number', () => {
        expect(PowerUp(2, 3)).toBe(8);
      });

      it('should return one when the exponent is zero', () => {
        expect(PowerUp(5, 0)).toBe(1);
      });

      it('should calculate powers of negative numbers', () => {
        expect(PowerUp(-2, 3)).toBe(-8);
      });
    });
  });

  /**
   * Sets up the Testing component before each component test.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testing],
    }).compileComponents();

    fixture = TestBed.createComponent(Testing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  /**
   * Verifies that the Testing component is created successfully.
   */
  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
});
