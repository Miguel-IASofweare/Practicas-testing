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
  if (number2 == 0){
    return console.log("Error: You can't divide by 0");
  } else {
    return number1/number2;
  }
}

function Multiplication (number1:number, number2:number){
  return number1*number2;
}

function PowerUp (number1:number, number2:number){
  return number1**number2;
}
