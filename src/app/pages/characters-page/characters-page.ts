import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HpService } from '../../services/hp';
import { CharacterCardComponent } from '../../components/character-card/character-card';

@Component({
  selector: 'app-characters-page',
  standalone: true,
  imports: [CharacterCardComponent],
  templateUrl: './characters-page.html',
  styleUrl: './characters-page.scss'
})
export class CharactersPageComponent {
  private service = inject(HpService);
  
  activeCharacter = signal<string | null>(null);
  
  characters = toSignal(this.service.getStudents(), { initialValue: [] });

  setActive(name: string) {
    this.activeCharacter.set(name);
  }
}