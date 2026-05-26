import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { AlunoService } from '../../services/aluno';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-aluno-detalhes',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './aluno-detalhes.html',
  styleUrls: ['./aluno-detalhes.css']
})
export class AlunoDetalhes implements OnInit, OnDestroy {
  aluno: any;
  carregando = true;
  erro: string = '';
  private destroy$ = new Subject<void>();

  constructor(private route: ActivatedRoute, private alunoService: AlunoService) {}

  ngOnInit(): void {
    // Observe paramMap to handle param changes when route is reused
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const ra = params.get('ra');
      console.log('[AlunoDetalhes] Param RA (observed):', ra);

      if (!ra) {
        this.erro = 'RA do aluno não informado.';
        this.carregando = false;
        return;
      }

      this.carregando = true;
      this.erro = '';

      this.alunoService.getAlunoByRa(ra).pipe(takeUntil(this.destroy$)).subscribe({
        next: (dados) => {
          console.log('[AlunoDetalhes] Dados do aluno:', dados);
          this.aluno = dados;
          this.carregando = false;
        },
        error: (err) => {
          console.error('[AlunoDetalhes] Erro ao carregar aluno:', err);
          this.erro = 'Não foi possível carregar os detalhes do aluno.';
          this.carregando = false;
        }
      });
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}