import { Routes } from '@angular/router';
import { AlunoLista } from './components/aluno-lista/aluno-lista';
import { AlunoDetalhes } from './components/aluno-detalhes/aluno-detalhes';
import { AlunoDisciplinas } from './components/aluno-disciplinas/aluno-disciplinas';
import { AlunoEditar } from './components/aluno-editar/aluno-editar';

export const routes: Routes = [
  { path: '', redirectTo: '/alunos', pathMatch: 'full' },
  { path: 'alunos', component: AlunoLista },
  { path: 'alunos/editar/:ra', component: AlunoEditar },
  { path: 'alunos/:ra/disciplinas', component: AlunoDisciplinas },
  { path: 'alunos/:ra', component: AlunoDetalhes }
];