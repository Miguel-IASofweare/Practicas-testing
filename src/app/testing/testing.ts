import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-testing',
  styleUrl: './testing.scss',
  templateUrl: './testing.html',
})
export class Testing {}

export function Sum(number1: number, number2: number): number {
  return number1 + number2;
}

export function Subtraction(number1: number, number2: number): number {
  return number1 - number2;
}

export function Division(number1: number, number2: number): number {
  if (number2 === 0) {
    throw new Error("You can't divide by 0");
  }
  return number1 / number2;
}

export function Multiplication(number1: number, number2: number): number {
  return number1 * number2;
}

export function PowerUp(number1: number, number2: number): number {
  return number1 ** number2;
}

interface InsurancePolicy {
  name: string;
  address: string;
  StartDate: Date;
  EndDate: Date;
  TypeInsurance: string;
  state: boolean;
}

const Insurance_type1: InsurancePolicy = {
  name: 'Ias-industreis',
  address: 'carra 0 # 0-0',
  StartDate: new Date('2026-12-12'),
  EndDate: new Date('2027-12-12'),
  TypeInsurance: 'Insurance-car',
  state: true,
};

function view_name(Insurance_type1: InsurancePolicy): void {
  console.log(Insurance_type1.name);
}
view_name(Insurance_type1);
