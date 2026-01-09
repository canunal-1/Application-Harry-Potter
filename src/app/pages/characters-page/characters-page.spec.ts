import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharactersPageComponent } from './characters-page';

describe('CharactersPage', () => {
  let component: CharactersPageComponent;
  let fixture: ComponentFixture<CharactersPageComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharactersPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CharactersPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
