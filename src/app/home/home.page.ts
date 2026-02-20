import { Component, OnInit } from '@angular/core';
import { DatabaseService } from '../services/database.service';
import { Lancamento } from '../models/lancamento.model';
import { ModalController, AlertController } from '@ionic/angular';
import { LancamentoFormComponent } from '../modals/lancamento-form/lancamento-form.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  lancamentos: Lancamento[] = [];
  filteredLancamentos: Lancamento[] = [];

  // Dashboard indicators
  saldoAtual = 0;
  receitasMes = 0;
  despesasMes = 0;
  receitasPendentesMes = 0;
  despesasPendentesMes = 0;
  saldoPrevisto = 0;

  constructor(
    private db: DatabaseService,
    private modalCtrl: ModalController,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() {
    this.db.lancamentos$.subscribe(data => {
      this.lancamentos = data;
      this.calculateDashboard();
    });
  }

  calculateDashboard() {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    this.saldoAtual = this.lancamentos
      .reduce((acc, curr) => {
        if (!curr.pago) return acc;
        return curr.tipo === 'receita' ? acc + curr.valor : acc - curr.valor;
      }, 0);

    const monthData = this.lancamentos.filter(l => {
      const d = new Date(l.vencimento);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    this.receitasMes = monthData
      .filter(l => l.tipo === 'receita')
      .reduce((acc, curr) => acc + curr.valor, 0);

    this.despesasMes = monthData
      .filter(l => l.tipo === 'despesa')
      .reduce((acc, curr) => acc + curr.valor, 0);

    this.receitasPendentesMes = monthData
      .filter(l => l.tipo === 'receita' && !l.pago)
      .reduce((acc, curr) => acc + curr.valor, 0);

    this.despesasPendentesMes = monthData
      .filter(l => l.tipo === 'despesa' && !l.pago)
      .reduce((acc, curr) => acc + curr.valor, 0);

    this.saldoPrevisto = (this.saldoAtual + this.receitasPendentesMes) - this.despesasPendentesMes;

    this.filteredLancamentos = [...this.lancamentos];
  }

  async openAddModal() {
    const modal = await this.modalCtrl.create({
      component: LancamentoFormComponent
    });
    await modal.present();

    const { data, role } = await modal.onWillDismiss();
    if (role === 'confirm') {
      await this.db.createLancamento(data);
    }
  }

  async openEditModal(l: Lancamento) {
    const modal = await this.modalCtrl.create({
      component: LancamentoFormComponent,
      componentProps: { lancamento: l }
    });
    await modal.present();

    const { data, role } = await modal.onWillDismiss();
    if (role === 'confirm') {
      await this.db.updateLancamento({ ...data, id: l.id });
    }
  }

  async togglePago(l: Lancamento) {
    await this.db.togglePago(l.id, !l.pago);
  }

  async delete(id: string) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar Exclusão',
      message: 'Deseja excluir este registro?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Excluir', handler: () => this.db.deleteLancamento(id) }
      ]
    });
    await alert.present();
  }

  filterDates = { start: '', end: '' };

  onFilterChange(event: any, field: 'start' | 'end') {
    this.filterDates[field] = event.detail.value;
    this.applyFilters();
  }

  applyFilters() {
    const { start, end } = this.filterDates;
    if (start && end) {
      this.filteredLancamentos = this.lancamentos.filter(l => {
        const d = l.vencimento.split('T')[0];
        return d >= start && d <= end;
      });
    } else {
      this.filteredLancamentos = [...this.lancamentos];
    }
  }
}
