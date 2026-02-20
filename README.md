# Contas App 💰

O **Contas App** é uma aplicação completa para controle financeiro pessoal, desenvolvida com tecnologias modernas para garantir performance, persistência de dados local e facilidade de uso em dispositivos móveis.

## 🚀 Funcionalidades

- **Dashboard Financeiro**: Resumo mensal completo com Saldo Atual, Receitas e Despesas do mês.
- **Balanço Previsto**: Cálculo inteligente que alerta se o saldo será suficiente para cobrir as contas futuras.
- **Gerenciamento de Lançamentos**: Cadastro, edição e exclusão de receitas e despesas.
- **Status de Pagamento**: Controle simplificado de contas pagas e pendentes.
- **Filtros Dinâmicos**: Filtragem inteligente por período para análise detalhada dos gastos.
- **Persistência Local**: Uso de SQLite para manter seus dados seguros diretamente no dispositivo.

## 🛠️ Tecnologias Utilizadas

- **Framework**: [Ionic Framework](https://ionicframework.com/) (v8+)
- **Core**: [Angular](https://angular.io/) (v20+)
- **App Nativo**: [Capacitor](https://capacitorjs.com/) (v8+)
- **Banco de Dados**: [SQLite](https://github.com/capacitor-community/sqlite) via Capacitor Community Plugin
- **Design**: Ionic UI Components com estética moderna e suporte a Dark Mode.
- **Containerização**: [Docker](https://www.docker.com/) & Docker Compose.

## 📋 Pré-requisitos

- **Node.js**: v20 ou superior
- **NPM**: v10 ou superior
- **Ionic CLI**: `npm install -g @ionic/cli`
- **Docker** (Opcional, para rodar via container)

## 🔧 Instalação e Execução

### 1. Clonar o Repositório
```bash
git clone https://github.com/seu-usuario/contas-app.git
cd contas-app
```

### 2. Rodar via Docker (Recomendado para Desenvolvimento Web)
```bash
docker-compose up -d
```
O app estará disponível em `http://localhost:8100`.

### 3. Rodar Localmente (Nativo)
```bash
npm install
npm start
```

## 📱 Build para Android

Para gerar o APK ou rodar no smartphone:

1. **Sincronizar o Capacitor**:
   ```bash
   npx cap sync android
   ```

2. **Abrir no Android Studio**:
   ```bash
   npx cap open android
   ```

3. **Build do APK**: No Android Studio, vá em `Build > Build Bundle(s) / APK(s) > Build APK(s)`.

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

---
Desenvolvido por [Jean](https://github.com/seu-usuario)
