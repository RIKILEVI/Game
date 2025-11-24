import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorComponent } from '../color/color';
import { generateRandomColor } from '../utils';
@Component({
  selector: 'app-color-list',
  standalone: true,
  imports: [CommonModule, ColorComponent],
  templateUrl: './color-list.html',
  styleUrls: ['./color-list.css']
})
export class ColorListComponent {
  numberOfColors = 3;
  colors: string[] = [];
  targetColor = '';
  selected: number | null = null;
  correctIndex = 0;
  constructor() {
    this.newGame();
  }
  newGame() {
    this.selected = null;
    this.colors = [];
    for (let i = 0; i < this.numberOfColors; i++) {
      this.colors.push(generateRandomColor());
    }
    this.correctIndex = Math.floor(Math.random() *
      this.numberOfColors);
    this.targetColor = this.colors[this.correctIndex];
  }
  choose(index: number) {
    this.selected = index;
  }
  isCorrect(index: number): boolean | null {
    if (this.selected === null) return null;
    return index === this.correctIndex;
  }
}
