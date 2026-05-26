import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { AlunoService } from '../../services/aluno';

@Component({
  selector: 'app-aluno-disciplinas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './aluno-disciplinas.html',
  styleUrls: ['./aluno-disciplinas.css']
})
export class AlunoDisciplinas implements OnInit {
  disciplinas: any[] = [];
  raAluno: string = '';
  carregando = true;
  erro: string = '';

  constructor(private route: ActivatedRoute, private alunoService: AlunoService) {}

  ngOnInit(): void {
    this.raAluno = this.route.snapshot.paramMap.get('ra') || '';
    if (!this.raAluno) {
      this.erro = 'RA do aluno não informado.';
      this.carregando = false;
      return;
    }

    this.alunoService.getDisciplinasByRa(this.raAluno).subscribe({
      next: (dados) => {
        this.disciplinas = dados;
        this.carregando = false;
      },
      error: (err) => {
        console.error('[AlunoDisciplinas] Erro ao carregar disciplinas:', err);
        this.erro = 'Não foi possível carregar as disciplinas do aluno.';
        this.carregando = false;
      }
    });
  }
}