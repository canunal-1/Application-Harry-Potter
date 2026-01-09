import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Staff } from '../../models/hp.types';

@Component({
  selector: 'app-staff-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './staff-list.html',
  styleUrl: './staff-list.scss'
})
export class StaffListComponent {
  staff = input.required<Staff[]>();
}