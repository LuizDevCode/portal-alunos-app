import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlunoEditar } from './aluno-editar';

describe('AlunoEditar', () => {
  let component: AlunoEditar;
  let fixture: ComponentFixture<AlunoEditar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlunoEditar],
    }).compileComponents();

    fixture = TestBed.createComponent(AlunoEditar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
