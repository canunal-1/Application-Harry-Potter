import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, delay, map, of } from 'rxjs';
import { Staff, Character } from '../models/hp.types';

@Injectable({ providedIn: 'root' })
export class HpService {
  private http = inject(HttpClient);
  private apiUrl = 'https://hp-api.onrender.com/api/characters';

  private mockStaff: Staff[] = [
    { id: '1', name: 'Minerva McGonagall', species: 'human', house: 'Gryffindor', image: 'https://ik.imagekit.io/hpapi/mcgonagall.jpg', patronus: 'Tabby cat' },
    { id: '2', name: 'Severus Snape', species: 'human', house: 'Slytherin', image: 'https://ik.imagekit.io/hpapi/snape.jpg', patronus: 'Doe' },
    { id: '3', name: 'Rubeus Hagrid', species: 'half-giant', house: 'Gryffindor', image: 'https://ik.imagekit.io/hpapi/hagrid.png', patronus: 'None' },
    { id: '4', name: 'Albus Dumbledore', species: 'human', house: 'Gryffindor', image: 'https://ik.imagekit.io/hpapi/dumbledore.jpg', patronus: 'Phoenix' },
  ];

  private mockStudents: Character[] = [
    { id: 's1', name: 'Harry Potter', house: 'Gryffindor', image: 'https://ik.imagekit.io/hpapi/harry.jpg', actor: 'Daniel Radcliffe' },
    { id: 's2', name: 'Hermione Granger', house: 'Gryffindor', image: 'https://ik.imagekit.io/hpapi/hermione.jpeg', actor: 'Emma Watson' },
    { id: 's3', name: 'Ron Weasley', house: 'Gryffindor', image: 'https://ik.imagekit.io/hpapi/ron.jpg', actor: 'Rupert Grint' },
    { id: 's4', name: 'Draco Malfoy', house: 'Slytherin', image: 'https://ik.imagekit.io/hpapi/draco.jpg', actor: 'Tom Felton' },
    { id: 's5', name: 'Neville Longbottom', house: 'Gryffindor', image: 'https://ik.imagekit.io/hpapi/neville.jpg', actor: 'Matthew Lewis' },
    { id: 's6', name: 'Luna Lovegood', house: 'Ravenclaw', image: 'https://ik.imagekit.io/hpapi/luna.jpg', actor: 'Evanna Lynch' },
    { id: 's7', name: 'Ginny Weasley', house: 'Gryffindor', image: 'https://ik.imagekit.io/hpapi/ginny.jpg', actor: 'Bonnie Wright' },
    { id: 's8', name: 'Cedric Diggory', house: 'Hufflepuff', image: 'https://ik.imagekit.io/hpapi/cedric.png', actor: 'Robert Pattinson' }
  ];

  getStaff() {
    return this.http.get<Staff[]>(`${this.apiUrl}/staff`).pipe(
      delay(800),
      map(staff => staff.filter(s => s.image && s.image !== '')),
      catchError(() => of(this.mockStaff))
    );
  }

  getStudents() {
    return this.http.get<Character[]>(`${this.apiUrl}/students`).pipe(
      map(() => this.mockStudents), 
      catchError(() => of(this.mockStudents))
    );
  }
}