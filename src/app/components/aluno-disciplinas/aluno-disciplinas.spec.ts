import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlunoDisciplinas } from './aluno-disciplinas';

describe('AlunoDisciplinas', () => {
  let component: AlunoDisciplinas;
  let fixture: ComponentFixture<AlunoDisciplinas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlunoDisciplinas],
    }).compileComponents();

    fixture = TestBed.createComponent(AlunoDisciplinas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
