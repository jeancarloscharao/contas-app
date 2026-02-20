import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController, NavParams } from '@ionic/angular';
import { Lancamento } from '../../models/lancamento.model';
import { OnInit, inject } from '@angular/core';

@Component({
  selector: 'app-lancamento-form',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>{{ isEdit ? 'Editar' : 'Novo' }} Lançamento</ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="cancel()">Fechar</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-item>
        <ion-label position="stacked">Descrição</ion-label>
        <ion-input [(ngModel)]="lancamento.descricao" placeholder="Ex: Aluguel, Salário"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Valor</ion-label>
        <ion-input type="number" [(ngModel)]="lancamento.valor" placeholder="0.00"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Vencimento</ion-label>
        <ion-datetime-button datetime="datetime"></ion-datetime-button>
        <ion-modal [keepContentsMounted]="true">
          <ng-template>
            <ion-datetime id="datetime" presentation="date" [(ngModel)]="lancamento.vencimento"></ion-datetime>
          </ng-template>
        </ion-modal>
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Tipo</ion-label>
        <ion-select [(ngModel)]="lancamento.tipo">
          <ion-select-option value="receita">Receita (Entrada)</ion-select-option>
          <ion-select-option value="despesa">Despesa (Saída)</ion-select-option>
        </ion-select>
      </ion-item>

      <ion-item lines="none">
        <ion-label>Já está pago?</ion-label>
        <ion-checkbox slot="end" [(ngModel)]="lancamento.pago"></ion-checkbox>
      </ion-item>

      <ion-button expand="block" (click)="save()" class="ion-margin-top" [disabled]="!isValid()">
        Salvar Registro
      </ion-button>
    </ion-content>
  `,
  styles: [`
    ion-datetime-button {
      margin-top: 10px;
    }
  `]
})
export class LancamentoFormComponent implements OnInit {
  isEdit = false;
  lancamento: any = {
    descricao: '',
    valor: 0,
    vencimento: new Date().toISOString(),
    tipo: 'despesa',
    pago: false
  };

  constructor(
    private modalCtrl: ModalController,
    private navParams: NavParams
  ) { }

  ngOnInit() {
    const existing = this.navParams.get('lancamento');
    if (existing) {
      this.isEdit = true;
      this.lancamento = { ...existing };
    }
  }

  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

  save() {
    return this.modalCtrl.dismiss(this.lancamento, 'confirm');
  }

  isValid() {
    return this.lancamento.descricao.length > 2 && this.lancamento.valor > 0;
  }
}
