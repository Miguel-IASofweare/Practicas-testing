import { Component } from '@angular/core';

/**
 * Angular component used for testing.
 */
@Component({
  imports: [],
  selector: 'app-testing',
  styleUrl: './testing.scss',
  templateUrl: './testing.html',
})
export class Testing {}

/**
 * Adds two numbers.
 *
 * @param number1 - The first number.
 * @param number2 - The second number.
 * @returns The sum of both numbers.
 */
export function Sum(number1: number, number2: number): number {
  return number1 + number2;
}

/**
 * Subtracts two numbers.
 *
 * @param number1 - The first number.
 * @param number2 - The number to subtract.
 * @returns The result of the subtraction.
 */
export function Subtraction(number1: number, number2: number): number {
  return number1 - number2;
}

/**
 * Divides two numbers.
 *
 * @param number1 - The number to divide.
 * @param number2 - The divisor.
 * @returns The result of the division.
 * @throws Error if the divisor is zero.
 */
export function Division(number1: number, number2: number): number {
  if (number2 === 0) {
    throw new Error("You can't divide by 0");
  }

  return number1 / number2;
}

/**
 * Multiplies two numbers.
 *
 * @param number1 - The first number.
 * @param number2 - The second number.
 * @returns The result of the multiplication.
 */
export function Multiplication(number1: number, number2: number): number {
  return number1 * number2;
}

/**
 * Calculates the power of a number.
 *
 * @param number1 - The base number.
 * @param number2 - The exponent.
 * @returns The result of the power operation.
 */
export function PowerUp(number1: number, number2: number): number {
  return number1 ** number2;
}

/**
 * Defines the information of an insurance policy.
 */
interface InsurancePolicy {
  name: string;
  address: string;
  StartDate: Date;
  EndDate: Date;
  TypeInsurance: string;
  state: boolean;
}

/**
 * Example of an insurance policy with its basic information.
 */
const Insurance_type1: InsurancePolicy = {
  name: 'Ias-industreis',
  address: 'carra 0 # 0-0',
  StartDate: new Date('2026-12-12'),
  EndDate: new Date('2027-12-12'),
  TypeInsurance: 'Insurance-car',
  state: true,
};

/**
 * Displays the name of an insurance policy in the console.
 *
 * @param Insurance_type1 - The insurance policy to display.
 * @returns Nothing.
 */
function view_name(Insurance_type1: InsurancePolicy): void {
  console.log(Insurance_type1.name);
}

view_name(Insurance_type1);