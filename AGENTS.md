<!-- # AGENTS.md

## 1. Objetivo do projeto

Este projeto é um website desenvolvido para representar a identidade e presença digital da marca.

O objetivo principal é manter uma experiência visual sofisticada, consistente, moderna e autoral, utilizando o novo guia de identidade visual da marca como referência principal.

O projeto existente deve ser evoluído e refatorado quando necessário. Não recrie a aplicação do zero sem uma necessidade técnica clara.

---

## 2. Stack

Este projeto utiliza:

* Next.js
* React
* TypeScript
* Tailwind CSS
* Framer Motion
* next/image

Antes de adicionar qualquer dependência nova, verifique se a funcionalidade pode ser implementada utilizando as ferramentas e dependências já existentes.

Não substitua a stack atual sem uma justificativa técnica clara.

---

## 3. Regra principal: preservar o projeto existente

Ao implementar novas funcionalidades ou o redesign:

* preserve as funcionalidades existentes;
* preserve as rotas existentes;
* preserve os dados existentes;
* preserve textos e conteúdos, salvo quando solicitado;
* preserve integrações existentes;
* reutilize componentes quando fizer sentido;
* evite duplicação de código;
* evite criar componentes desnecessários;
* não remova funcionalidades apenas para simplificar a implementação.

O redesign deve modificar principalmente a apresentação visual e a experiência do usuário.

Antes de alterar uma estrutura existente, procure entender como ela está sendo utilizada em outras partes do projeto.

---

# 4. Identidade visual

O novo design deve seguir o guia visual da marca fornecido pelo proprietário do projeto.

A identidade visual deve ser tratada como uma fonte de verdade para:

* cores;
* tipografia;
* hierarquia visual;
* espaçamentos;
* formas;
* bordas;
* sombras;
* composição;
* imagens;
* elementos gráficos;
* proporções;
* tratamento de textos;
* microinterações;
* animações.

Não introduza estilos visuais aleatórios apenas porque são tendências atuais.

Toda decisão visual deve contribuir para a identidade da marca.

## Princípios visuais

O design deve buscar:

* consistência;
* personalidade;
* sofisticação;
* clareza;
* boa hierarquia;
* equilíbrio entre espaços vazios e elementos visuais;
* excelente legibilidade;
* aparência intencional;
* responsividade.

Evite:

* excesso de elementos decorativos;
* gradientes sem função;
* sombras exageradas;
* excesso de bordas;
* efeitos visuais genéricos;
* animações excessivas;
* componentes visualmente desconectados entre si.

---

# 5. Sistema de design

Sempre que possível, centralize decisões visuais através de tokens ou classes reutilizáveis.

Evite repetir valores arbitrários em diversos componentes.

Exemplo:

Não fazer:

```tsx
<div className="bg-[#123456]">
```

em vários arquivos se essa cor fizer parte da identidade principal.

Prefira estabelecer uma convenção reutilizável através do Tailwind ou da configuração de estilos existente.

O mesmo princípio vale para:

* cores;
* espaçamentos;
* border-radius;
* sombras;
* tamanhos de fonte;
* pesos tipográficos;
* larguras máximas;
* transições.

---

# 6. Componentização

Componentes devem ter responsabilidades claras.

Prefira:

```text
components/
├── Header
├── Hero
├── Section
├── Button
├── Card
└── Footer
```

em vez de concentrar toda a interface em uma única página.

Crie componentes reutilizáveis quando:

* o elemento aparece mais de uma vez;
* possui comportamento próprio;
* possui estrutura visual complexa;
* facilita a manutenção;
* melhora a legibilidade do código.

Não crie abstrações excessivamente genéricas sem necessidade.

---

# 7. TypeScript

Utilize TypeScript de forma consistente.

Evite:

```ts
any
```

quando existir uma alternativa tipada.

Prefira interfaces ou tipos claros para props e dados.

Exemplo:

```ts
interface CardProps {
  title: string
  description: string
  image?: string
}
```

Não desabilite erros do TypeScript apenas para fazer o build passar.

Se encontrar um erro, procure corrigir a causa.

---

# 8. Tailwind CSS

Utilize Tailwind seguindo os padrões já existentes no projeto.

Evite misturar estilos inline sem necessidade.

Evite criar grandes blocos de CSS tradicional quando Tailwind puder resolver o problema de maneira clara.

Mantenha as classes organizadas e legíveis.

Quando uma combinação de estilos for repetida frequentemente, considere transformá-la em um componente ou abstração apropriada.

Não introduza valores arbitrários repetidamente quando eles poderiam fazer parte do sistema visual.

---

# 9. Responsividade

Todo componente novo ou alterado deve funcionar em diferentes tamanhos de tela.

Considere pelo menos:

* mobile pequeno;
* mobile;
* tablet;
* desktop;
* telas grandes.

O layout não deve depender de uma única resolução.

Verifique especialmente:

* overflow horizontal;
* textos muito grandes;
* imagens;
* navegação;
* espaçamentos;
* botões;
* grids;
* containers;
* animações.

Nunca permita que uma animação cause overflow horizontal inesperado.

---

# 10. Imagens

Utilize `next/image` quando apropriado.

Sempre que possível:

* defina dimensões adequadas;
* utilize `sizes` quando necessário;
* utilize `priority` somente para imagens realmente prioritárias;
* mantenha boa qualidade visual;
* preserve proporções;
* evite distorções.

Não substitua imagens existentes sem autorização.

---

# 11. Animações

O projeto utiliza Framer Motion.

As animações devem:

* reforçar a experiência;
* ser sutis;
* possuir propósito;
* respeitar a identidade visual;
* funcionar em dispositivos móveis.

Evite animações excessivas ou que prejudiquem performance.

Sempre verificar se animações horizontais podem causar overflow.

Exemplo de cuidado:

```tsx
initial={{ x: 50 }}
```

pode causar overflow dependendo da estrutura do elemento.

Quando necessário, prefira alternativas que não alterem o tamanho visual do layout ou controle o overflow adequadamente.

---

# 12. Acessibilidade

Novos componentes devem considerar acessibilidade.

Sempre que apropriado:

* utilize HTML semântico;
* forneça `alt` para imagens;
* utilize botões para ações;
* utilize links para navegação;
* mantenha contraste adequado;
* mantenha estados de foco;
* não dependa apenas de cor para comunicar informações.

Não utilize elementos `div` como substitutos desnecessários de botões ou links.

---

# 13. SEO

Preserve e melhore as configurações de SEO existentes.

Ao modificar páginas importantes, considere:

* title;
* description;
* Open Graph;
* Twitter metadata;
* URLs;
* headings;
* conteúdo semântico;
* imagens de compartilhamento.

Não remova metadata existente sem motivo.

---

# 14. Performance

Priorize uma implementação eficiente.

Evite:

* dependências desnecessárias;
* JavaScript excessivo no cliente;
* componentes `use client` sem necessidade;
* imagens excessivamente grandes;
* animações pesadas;
* renderizações desnecessárias.

Sempre que possível, prefira Server Components quando não houver necessidade de interatividade no cliente.

---

# 15. Antes de modificar arquivos

Antes de implementar uma alteração significativa:

1. Analise os arquivos envolvidos.
2. Entenda como eles se relacionam.
3. Verifique se existem componentes reutilizáveis.
4. Verifique se existem estilos ou tokens já definidos.
5. Identifique possíveis efeitos colaterais.
6. Faça a menor alteração necessária para atingir o objetivo.

Não reescreva arquivos inteiros sem necessidade.

---

# 16. Durante o desenvolvimento

Ao implementar uma tarefa:

1. Entenda o código existente.
2. Planeje a alteração.
3. Implemente.
4. Revise o código alterado.
5. Verifique erros de TypeScript.
6. Verifique problemas de responsividade.
7. Verifique possíveis problemas de acessibilidade.
8. Execute o lint/build quando apropriado.
9. Corrija erros encontrados.
10. Informe resumidamente o que foi alterado.

---

# 17. Não alterar sem autorização

Não faça alterações fora do escopo solicitado apenas para "melhorar" o projeto.

Não:

* troque a biblioteca de UI sem necessidade;
* troque o framework;
* altere a arquitetura inteira;
* remova funcionalidades;
* altere conteúdo importante;
* altere URLs;
* remova dependências sem verificar seu uso;
* substitua imagens;
* altere configurações de deploy;

sem uma razão clara ou solicitação explícita.

---

# 18. Git

Presuma que o projeto esteja versionado com Git.

Não faça:

```bash
git reset --hard
```

ou comandos destrutivos semelhantes sem autorização explícita.

Não sobrescreva alterações feitas pelo usuário.

Antes de modificar arquivos importantes, considere o estado atual do Git.

---

# 19. Comunicação

Ao concluir uma tarefa, informe:

* quais arquivos foram modificados;
* o que foi alterado;
* eventuais decisões importantes;
* problemas encontrados;
* testes/build executados;
* problemas que ainda precisam de atenção.

Não explique cada pequena alteração se isso tornar a resposta desnecessariamente longa.

---

# 20. Regra para o redesign

O objetivo não é simplesmente criar um site "bonito".

O objetivo é transformar o sistema visual existente para que ele represente fielmente a nova identidade visual da marca.

Sempre priorize:

1. identidade da marca;
2. consistência visual;
3. experiência do usuário;
4. acessibilidade;
5. responsividade;
6. performance;
7. manutenção do código.

Quando houver conflito entre uma tendência visual e o guia de identidade da marca, o guia da marca deve prevalecer.

---

# 21. Processo recomendado para grandes alterações

Para alterações grandes, trabalhe incrementalmente.

Preferência:

```text
Analisar
↓
Planejar
↓
Implementar
↓
Testar
↓
Revisar
↓
Ajustar
```

Evite modificar dezenas de componentes simultaneamente sem verificar o resultado intermediário.

Para redesigns, priorize:

```text
Design system
↓
Header
↓
Hero
↓
Seções principais
↓
Componentes reutilizáveis
↓
Footer
↓
Responsividade
↓
Animações
↓
SEO
↓
Performance
↓
Build final
``` -->
