import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Capacitor } from '@capacitor/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Lancamento } from '../models/lancamento.model';
import { v4 as uuidv4 } from 'uuid';

@Injectable({
    providedIn: 'root'
})
export class DatabaseService {
    private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
    private db!: SQLiteDBConnection;
    private lancamentosSubject = new BehaviorSubject<Lancamento[]>([]);
    public lancamentos$: Observable<Lancamento[]> = this.lancamentosSubject.asObservable();

    constructor() {
        this.init();
    }

    async init() {
        try {
            const platform = Capacitor.getPlatform();

            if (platform === 'web') {
                const jeepSqlite = document.querySelector('jeep-sqlite');
                if (jeepSqlite) {
                    await this.sqlite.initWebStore();
                }
            }

            this.db = await this.sqlite.createConnection('contas_db', false, 'no-encryption', 1, false);
            await this.db.open();

            const schema = `
        CREATE TABLE IF NOT EXISTS lancamentos (
          id TEXT PRIMARY KEY NOT NULL,
          descricao TEXT NOT NULL,
          valor REAL NOT NULL,
          vencimento TEXT NOT NULL,
          tipo TEXT CHECK(tipo IN ('receita', 'despesa')) NOT NULL,
          pago INTEGER NOT NULL DEFAULT 0
        );
      `;
            await this.db.execute(schema);
            await this.loadLancamentos();
        } catch (err) {
            console.error('Database initialization error:', err);
        }
    }

    async loadLancamentos() {
        const res = await this.db.query('SELECT * FROM lancamentos ORDER BY vencimento DESC');
        const lancamentos: Lancamento[] = (res.values || []).map(row => ({
            ...row,
            pago: row.pago === 1
        }));
        this.lancamentosSubject.next(lancamentos);
    }

    async createLancamento(l: Omit<Lancamento, 'id'>) {
        const id = uuidv4();
        const query = `INSERT INTO lancamentos (id, descricao, valor, vencimento, tipo, pago) VALUES (?, ?, ?, ?, ?, ?)`;
        await this.db.run(query, [id, l.descricao, l.valor, l.vencimento, l.tipo, l.pago ? 1 : 0]);
        await this.loadLancamentos();
    }

    async updateLancamento(l: Lancamento) {
        const query = `UPDATE lancamentos SET descricao=?, valor=?, vencimento=?, tipo=?, pago=? WHERE id=?`;
        await this.db.run(query, [l.descricao, l.valor, l.vencimento, l.tipo, l.pago ? 1 : 0, l.id]);
        await this.loadLancamentos();
    }

    async togglePago(id: string, pago: boolean) {
        const query = `UPDATE lancamentos SET pago=? WHERE id=?`;
        await this.db.run(query, [pago ? 1 : 0, id]);
        await this.loadLancamentos();
    }

    async deleteLancamento(id: string) {
        const query = `DELETE FROM lancamentos WHERE id=?`;
        await this.db.run(query, [id]);
        await this.loadLancamentos();
    }

    async getFiltered(start: string, end: string) {
        const query = `SELECT * FROM lancamentos WHERE vencimento BETWEEN ? AND ? ORDER BY vencimento DESC`;
        const res = await this.db.query(query, [start, end]);
        return (res.values || []).map(row => ({
            ...row,
            pago: row.pago === 1
        })) as Lancamento[];
    }
}
