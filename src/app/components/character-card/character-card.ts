import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Character } from '../../models/hp.types';

@Component({
  selector: 'app-character-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './character-card.html',
  styleUrl: './character-card.scss',
})
export class CharacterCardComponent {
  character = input.required<Character>();
  isActive = input<boolean>(false);
  onSelect = output<string>();
}