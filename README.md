# 🔥 Super Grill Express & Maria da Villa — Plataforma Gastronômica

![Status](https://img.shields.io/badge/Status-Produ%C3%A7%C3%A3o-success?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Deploy](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

> Experiência web institucional e interativa para as marcas de alta gastronomia **Super Grill Express** e **Maria da Villa**, presentes em 11 dos principais shopping centers de São Paulo e Grande SP.

---

## 🌐 Demonstração ao Vivo

Acesse a aplicação em produção:  
👉 **[super-grill-maria-da-villa.vercel.app](https://super-grill-maria-da-villa.vercel.app)**

---

## 🎯 Diferenciais Técnicos Desenvolvidos para Portfólio

Este projeto foi desenhado para demonstrar domínio de **JavaScript Moderno (ES6+)**, **Manipulação Avançada de DOM**, **Arquitetura Orientada a Dados (Data-Driven)** e **Acessibilidade (WAI-ARIA)** sem dependência pesada de frameworks externos.

### 1. 🔍 Explorador Dinâmico de Unidades (Search & Filter)
- **Filtros reativos por marca**: Alternância instantânea entre *Todas as Lojas (11)*, *Super Grill (7)* e *Maria da Villa (4)*.
- **Busca em tempo real**: Algoritmo de filtragem textual por nome do shopping, bairro, endereço ou região metropolitana.
- **Integração com Google Maps API URLs**: Botão de rota direta em cada card para facilitar o deslocamento do cliente.
- **Feedback de estado vazio**: Mensagem orientada a UX quando nenhum resultado corresponde à pesquisa.

### 2. 🍽️ Ficha Gastronômica Interativa (Modal Acessível)
- Carrossel de especialidades com acionamento de **Modal Detalhado**.
- Apresenta informações culinárias completas, tempo médio de preparo, estimativa calórica e tags de harmonização.
- Totalmente acessível: suporte a fechamento por tecla <kbd>ESC</kbd>, clique no backdrop, foco gerenciado e atributos `role="dialog"`, `aria-modal="true"`.
- Ação direta com WhatsApp trazendo mensagem personalizada com o nome do prato selecionado.

### 3. ✉️ Formulário com Validação, Máscara e Toast Notification
- **Máscara dinâmica de telefone**: Formata automaticamente números fixos e celulares no padrão brasileiro `(XX) XXXXX-XXXX`.
- **Feedback assíncrono**: Botão de envio com spinner animado (`Loading State`) simulando requisições assíncronas via `async/await`.
- **Sistema de Toast Notifications**: Mensagens flutuantes animadas com auto-dismiss após 4.5 segundos, substituindo alertas nativos invasivos.

### 4. ⚡ Performance e Scroll Reveal
- Animações de revelação suaves implementadas via **`IntersectionObserver`**, evitando gargalos de processamento de scroll no thread principal.
- Imagens otimizadas com lazy loading e efeitos sutis de escala no hero.
- Carrossel e slider fotográfico com troca suave de slides e temporizadores com reset sob interação do usuário.

### 5. 📱 Acessibilidade (A11y) & SEO Técnico
- Atributos `aria-expanded`, `aria-controls` e `aria-label` em botões de navegação e carrossel.
- Metatags completas de **Open Graph** e **Twitter Cards** para previews ricos no WhatsApp, LinkedIn e redes sociais.
- Favicon estilizado em formato SVG moderno via data-URI.

---

## 📂 Estrutura do Projeto

```text
super-grill-maria-da-villa/
│
├── index.html          # Estrutura semântica, metatags Open Graph e componentes UI
├── css/
│   └── style.css       # Estilos customizados (keyframes, toasts, modais e scrollbars)
├── js/
│   └── script.js       # Lógica modular: busca, filtros, modal, máscaras e toasts
├── README.md           # Documentação técnica de engenharia
└── .gitignore          # Arquivos e diretórios ignorados pelo Git
```

---

## 💻 Como Executar Localmente

Como o projeto utiliza tecnologias web nativas, você pode executá-lo de forma simples:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Bia-farias/super-grill-maria-da-villa.git
   cd super-grill-maria-da-villa
   ```

2. **Abra com qualquer servidor estático local:**
   * Usando a extensão **Live Server** do VS Code, ou:
   * Usando **Node.js**:
     ```bash
     npx serve .
     ```
   * Usando **Python 3**:
     ```bash
     python -m http.server 3000
     ```

3. Abra o navegador em `http://localhost:3000`.

---

## 🛠️ Tecnologias e Ferramentas

* **Linguagens**: HTML5 Semântico, CSS3 Moderno, JavaScript ES6+
* **Framework CSS**: Tailwind CSS
* **Ícones**: Font Awesome 6
* **Tipografia**: Google Fonts (*Poppins* e *Montserrat*)
* **Hospedagem & CI/CD**: Vercel

---

## 📄 Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais informações.
