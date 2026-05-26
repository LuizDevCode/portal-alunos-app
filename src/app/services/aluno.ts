import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AlunoService {
  private apiUrl = 'http://localhost:3000/alunos';

  constructor(private http: HttpClient) {
    console.log('[AlunoService] Serviço inicializado com URL:', this.apiUrl);
  }

  getAlunos(): Observable<any[]> {
    console.log('[AlunoService] Requisição GET:', this.apiUrl);
    return this.http.get<any[]>(this.apiUrl).pipe(
      tap((dados) => {
        console.log('[AlunoService] Resposta recebida com sucesso:', dados);
      }),
      catchError((erro) => {
        console.error('[AlunoService] Erro na requisição:', erro);
        return throwError(() => erro);
      })
    );
  }

  getAlunoByRa(ra: string): Observable<any> {
    const url = `${this.apiUrl}/${ra}`;
    console.log('[AlunoService] Requisição GET:', url);
    return this.http.get<any>(url).pipe(
      catchError((erro) => {
        console.error('[AlunoService] Erro ao buscar aluno:', erro);
        return throwError(() => erro);
      })
    );
  }

  getDisciplinasByRa(ra: string): Observable<any[]> {
    const url = `${this.apiUrl}/${ra}/disciplinas`;
    console.log('[AlunoService] Requisição GET:', url);
    return this.http.get<any[]>(url).pipe(
      catchError((erro) => {
        console.error('[AlunoService] Erro ao buscar disciplinas:', erro);
        return throwError(() => erro);
      })
    );
  }

  updateAluno(ra: string, dados: any): Observable<any> {
    const url = `${this.apiUrl}/${ra}`;
    console.log('[AlunoService] Requisição PUT:', url, dados);
    return this.http.put<any>(url, dados).pipe(
      catchError((erro) => {
        console.error('[AlunoService] Erro ao atualizar aluno:', erro);
        return throwError(() => erro);
      })
    );
  }
}