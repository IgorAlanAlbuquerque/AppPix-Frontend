# PixApp

Projeto de estudo sobre o uso de **LLMs para gerar interfaces** a partir de três tipos de entrada: requisitos em Markdown, código exportado do Google Stitch e layouts do Figma.

O resultado é um front-end em Angular que simula um fluxo de Pix, com transferência, comprovante e extrato. Foi desenvolvido no módulo de UI/UX da UniPDS.

> **Este não é um produto real.** Não há backend: os dados do extrato são fictícios e nenhuma transferência é realizada.

## O que o projeto explora

Cada parte da interface nasceu de um tipo diferente de entrada. Os prompts e as referências estão no repositório, para que seja possível comparar o que foi pedido com o que foi gerado.

| Origem                  | Entrada                                                                                        | Prompt                                                            | Resultado                                                                                  |
| ----------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Briefing em texto       | [branding-briefing.txt](briefing/branding-briefing.txt)                                        | [design-tokens-generator.md](prompt/design-tokens-generator.md)   | Design tokens em [styles.css](src/styles.css)                                              |
| Requisitos em Markdown  | O próprio prompt                                                                               | [a11y-component-generator.md](prompt/a11y-component-generator.md) | [Formulário de transferência](src/app/pix-transfer) e [modal de erro](src/app/error-modal) |
| Código do Google Stitch | [code.html](modelo/code.html), [DESIGN.md](modelo/DESIGN.md) e [screen.png](modelo/screen.png) | [stitch-code-refactor.md](prompt/stitch-code-refactor.md)         | [Comprovante](src/app/pix-receipt)                                                         |
| Figma                   | [extrato-pix.png](imagem/extrato-pix.png) e [figma-specs.txt](briefing/figma-specs.txt)        | [figma-to-angular.md](prompt/figma-to-angular.md)                 | [Extrato](src/app/pix-history)                                                             |

Algumas diretrizes orientam todo o projeto, para que telas de origens diferentes pareçam parte do mesmo produto:

- **Design tokens:** os componentes usam as variáveis de `styles.css` em vez de cores fixas, mesmo quando a referência traz outra paleta.
- **Acessibilidade:** HTML semântico, WAI-ARIA, navegação por teclado e gerenciamento de foco.
- **Angular moderno:** componentes standalone, Signals e o novo control flow (`@if`, `@for`).

### Referências de design

| Comprovante (Google Stitch)                                                                    | Extrato (Figma)                                                                               |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| ![Comprovante de transferência Pix em tema escuro, gerado no Google Stitch](modelo/screen.png) | ![Extrato Pix com a lista de movimentações recentes, criado no Figma](imagem/extrato-pix.png) |

Estas imagens são as entradas fornecidas à LLM, não capturas do aplicativo.

## Funcionalidades

- **Transferência (`/`):** formulário com chave Pix, valor e data de agendamento, com validação e mensagens de erro acessíveis.
- **Limite de valor:** transferências acima de R$ 5.000,00 abrem um modal informando que é necessária a aprovação do gerente.
- **Comprovante:** substitui o formulário após a confirmação.
- **Extrato (`/extrato`):** lista de movimentações recebidas, enviadas e pagas.
- **Temas claro e escuro:** seguem a preferência do sistema.

## Tecnologias

- [Angular 22](https://angular.dev), com Signal Forms
- TypeScript
- CSS puro com custom properties
- [Material Symbols](https://fonts.google.com/icons)
- [Vitest](https://vitest.dev)

## Como executar

Você precisa do Node.js 22.22.3 ou superior na linha 22, 24.15 ou superior na linha 24, ou 26 em diante.

```bash
git clone https://github.com/IgorAlanAlbuquerque/AppPix-Frot-end.git
cd AppPix-Frot-end
npm install
npm start
```

Depois, acesse `http://localhost:4200/`.

| Comando         | O que faz                            |
| --------------- | ------------------------------------ |
| `npm start`     | Inicia o servidor de desenvolvimento |
| `npm test`      | Executa os testes unitários          |
| `npm run build` | Gera o build de produção em `dist/`  |

## Estrutura

```text
briefing/   Briefing de marca e especificações do Figma
imagem/     Layout do extrato exportado do Figma
modelo/     Tela exportada do Google Stitch (código, design e imagem)
prompt/     Prompts usados para gerar tokens e componentes
src/
  styles.css        Design tokens e estilos globais
  app/
    pix-transfer/   Formulário de transferência
    pix-receipt/    Comprovante
    pix-history/    Extrato
    error-modal/    Modal de erro
```
