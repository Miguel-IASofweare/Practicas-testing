import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-calculator',
  styleUrl: './calculator.scss',
  templateUrl: './calculator.html',
})
export class Calculator {}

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
