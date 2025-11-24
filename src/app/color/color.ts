import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-color',
  standalone: true,
  templateUrl: './color.html',
  styleUrls: ['./color.css']
})
export class ColorComponent {
  @Input() color!: string;
  @Input() isCorrect: boolean | null = null;
}
