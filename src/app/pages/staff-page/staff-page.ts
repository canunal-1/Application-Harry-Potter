import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { HpService } from '../../services/hp';
import { StaffListComponent } from '../../components/staff-list/staff-list';
import { Staff } from '../../models/hp.types';

@Component({
  selector: 'app-staff-page',
  standalone: true,
  imports: [StaffListComponent],
  template: `
    <div class="page-container">
      <header class="page-header">
        <h1>Staff Hogwarts</h1>
        @if (!isLoading() && !error()) {
          <div class="counter-badge">{{ staffCount() }} membres</div>
        }
      </header>

      @if (isLoading()) {
        <div class="loading">Chargement...</div>
      } @else if (error()) {
        <div class="error">{{ error() }}</div>
      } @else {
        <app-staff-list [staff]="staffList()" />
      }
    </div>
  `,
  styles: [/* ... */]
})
export class StaffPageComponent implements OnInit {
  private hpService = inject(HpService);

  // Signals d'état
  staffList = signal<Staff[]>([]);
  isLoading = signal<boolean>(true);
  error = signal<string | null>(null);

  // Signal dérivé
  staffCount = computed(() => this.staffList().length);

  ngOnInit() {
    this.hpService.getStaff().subscribe({
      next: (data) => {
        this.staffList.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Erreur API');
        this.isLoading.set(false);
      }
    });
  }
}