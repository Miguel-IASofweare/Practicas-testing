import { NodeWithI18n } from '@angular/compiler';
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-testing',
  styleUrl: './testing.scss',
  templateUrl: './testing.html',
})
export class Testing {}

function Sum (number1:number, number2:number): number{
  return number1+number2;
}

function Subtraction (number1:number, number2:number): number{
  return number1-number2;
}

function Division (number1:number, number2:number): number{
  if (number2 === 0){
    throw new Error("You can't divide by 0");
  }
  return number1/number2;
}

function Multiplication (number1:number, number2:number): number{
  return number1*number2;
}

function PowerUp (number1:number, number2:number): number {
  return number1**number2;
}

interface InsurancePolicy {

  name:String;
  address:String;
  StartDate:Date;
  EndDate:Date;
  TypeInsurance:String

}

