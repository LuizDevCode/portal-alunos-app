import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AlunoService } from '../../services/aluno';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-aluno-lista',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './aluno-lista.html',
  styleUrls: ['./aluno-lista.css']
})
export class AlunoLista implements OnInit, OnDestroy {
  alunos: any[] = [];
  erro: string = '';
  carregando: boolean = true;
  private destroy$ = new Subject<void>();

  constructor(
    private alunoService: AlunoService,
    private changeDetector: ChangeDetectorRef
  ) {
    console.log('[AlunoLista] Componente inicializado');
  }

  ngOnInit(): void {
    console.log('[AlunoLista] ngOnInit - Iniciando carregamento de dados');
    this.carregando = true;
    this.alunoService.getAlunos()
      .pipe(
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (dados) => {
          console.log('[AlunoLista] Dados recebidos:', dados);
          this.alunos = dados;
          this.carregando = false;
          this.changeDetector.markForCheck();
        },
        error: (erro) => {
          console.error('[AlunoLista] Erro ao carregar alunos:', erro);
          this.erro = 'Erro ao carregar a lista de alunos.';
          this.carregando = false;
          this.changeDetector.markForCheck();
        }
      });
  }

  ngOnDestroy(): void {
    console.log('[AlunoLista] Componente destruído');
    this.destroy$.next();
    this.destroy$.complete();
  }
}