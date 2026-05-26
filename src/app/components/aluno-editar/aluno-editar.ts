import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AlunoService } from '../../services/aluno';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-aluno-editar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './aluno-editar.html',
  styleUrls: ['./aluno-editar.css']
})
export class AlunoEditar implements OnInit, OnDestroy {
  aluno: any = { nome: '', disciplinas: [] };
  raOriginal: string = '';
  mensagem: string = '';
  isSucesso: boolean = false;
  carregando: boolean = true;
  erro: string = '';
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private alunoService: AlunoService
  ) {}

  ngOnInit(): void {
    // Use observable paramMap to handle route reuse and dynamic changes
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      this.raOriginal = params.get('ra') || '';
      console.log('[AlunoEditar] Param RA (observed):', this.raOriginal);

      if (!this.raOriginal) {
        this.erro = 'RA do aluno não informado.';
        this.carregando = false;
        return;
      }

      this.carregando = true;
      this.erro = '';

      this.alunoService.getAlunoByRa(this.raOriginal).pipe(takeUntil(this.destroy$)).subscribe({
        next: (dados) => {
          console.log('[AlunoEditar] Dados do aluno:', dados);
          this.aluno = dados;
          this.carregando = false;
        },
        error: (err) => {
          console.error('[AlunoEditar] Erro ao carregar aluno:', err);
          this.erro = 'Não foi possível carregar os dados do aluno.';
          this.carregando = false;
        }
      });
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  adicionarDisciplina() {
    if (!this.aluno.disciplinas) {
      this.aluno.disciplinas = [];
    }
    this.aluno.disciplinas.push({ codigo: '', nome: '', professor: '' });
  }

  removerDisciplina(index: number) {
    this.aluno.disciplinas.splice(index, 1);
  }

  salvarAlteracoes() {
    this.mensagem = '';
    this.alunoService.updateAluno(this.raOriginal, this.aluno).subscribe({
      next: () => {
        this.isSucesso = true;
        this.mensagem = 'Aluno atualizado com sucesso!';
        setTimeout(() => this.router.navigate(['/alunos']), 2000);
      },
      error: (err) => {
        console.error('[AlunoEditar] Erro ao salvar alterações:', err);
        this.isSucesso = false;
        this.mensagem = 'Erro ao atualizar os dados do aluno.';
      }
    });
  }
}