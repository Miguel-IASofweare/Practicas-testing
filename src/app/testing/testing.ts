import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-testing',
  styleUrl: './testing.scss',
  templateUrl: './testing.html',
})
export class Testing {}

function Sum (number1:number, number2:number){
  return number1+number2;
}

function Subtraction (number1:number, number2:number){
  return number1-number2;
}

function Division (number1:number, number2:number){
  return number1/number2;
}

function Multiplication (number1:number, number2:number){
  return number1*number2
}

