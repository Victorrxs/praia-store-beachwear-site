# Contribuindo para Corais Maritimus

Primeiro, obrigado por dedicar seu tempo para contribuir! ❤️

Todas as formas de contribuição são encorajadas e valorizadas. Veja o [Índice](#índice) para diferentes formas de ajudar e detalhes sobre como este projeto lida com elas. Por favor, leia a seção relevante antes de fazer sua contribuição. Isso tornará muito mais fácil para nós, mantenedores, e suavizará a experiência para todos os envolvidos. A comunidade aguarda suas contribuições! 🎉

## Índice

- [Código de Conduta](#código-de-conduta)
- [Tenho uma Pergunta](#tenho-uma-pergunta)
- [Quero Contribuir](#quero-contribuir)
  - [Reportando Bugs](#reportando-bugs)
  - [Sugerindo Melhorias](#sugerindo-melhorias)
  - [Seu Primeiro Código](#seu-primeiro-código)
  - [Melhorando a Documentação](#melhorando-a-documentação)
- [Guias de Estilo](#guias-de-estilo)
  - [Mensagens de Commit](#mensagens-de-commit)
  - [Código](#código)

## Código de Conduta

Este projeto e todos os participantes são governados por nosso código de conduta. Ao participar, você concorda em manter esse código. Por favor, reporte comportamento inaceitável.

## Tenho uma Pergunta

> Se você quiser fazer uma pergunta, assumimos que você leu a [Documentação](README.md) disponível.

Antes de fazer uma pergunta, é melhor procurar por [Issues](https://github.com/seu-usuario/corais-maritimus/issues) existentes que possam ajudá-lo. Caso tenha encontrado um issue adequado e ainda precise de esclarecimentos, você pode escrever sua pergunta nesse issue.

Se você ainda sentir a necessidade de fazer uma pergunta e precisar de esclarecimentos, recomendamos o seguinte:

- Abra um [Issue](https://github.com/seu-usuario/corais-maritimus/issues/new)
- Forneça o máximo de contexto possível sobre o que você está enfrentando
- Forneça versões de projeto e plataforma (nodejs, npm, etc), dependendo do que parece relevante

## Quero Contribuir

### Reportando Bugs

#### Antes de Enviar um Bug Report

Um bom bug report não deve deixar outras pessoas precisando perseguir você para obter mais informações. Portanto, pedimos que você investigue cuidadosamente, colete informações e descreva o problema em detalhes em seu relatório.

- Certifique-se de estar usando a versão mais recente
- Determine se seu bug é realmente um bug e não um erro do seu lado
- Verifique se já não existe um bug report para o seu problema
- Colete informações sobre o bug:
  - Stack trace (Traceback)
  - OS, Platform e Version (Windows, Linux, macOS, x86, ARM)
  - Versão do interpretador, compilador, SDK, runtime environment
  - Possivelmente sua entrada e a saída
  - Você consegue reproduzir o problema de forma confiável? E você também pode reproduzi-lo com versões mais antigas?

#### Como Envio um Bom Bug Report?

Usamos GitHub issues para rastrear bugs e erros. Se você encontrar um problema com o projeto:

- Abra um [Issue](https://github.com/seu-usuario/corais-maritimus/issues/new)
- Explique o comportamento que você esperaria e o comportamento real
- Por favor, forneça o máximo de contexto possível e descreva os *passos de reprodução*
- Forneça as informações que você coletou na seção anterior

### Sugerindo Melhorias

#### Antes de Enviar uma Sugestão de Melhoria

- Certifique-se de estar usando a versão mais recente
- Leia a [documentação](README.md) cuidadosamente e descubra se a funcionalidade já está coberta
- Pesquise nos [issues](https://github.com/seu-usuario/corais-maritimus/issues) para ver se a melhoria já foi sugerida
- Descubra se sua ideia se encaixa no escopo e objetivos do projeto

#### Como Envio uma Boa Sugestão de Melhoria?

Sugestões de melhoria são rastreadas como [GitHub issues](https://github.com/seu-usuario/corais-maritimus/issues).

- Use um **título claro e descritivo** para identificar a sugestão
- Forneça uma **descrição passo-a-passo da melhoria sugerida** com o máximo de detalhes possível
- **Descreva o comportamento atual** e **explique qual comportamento você esperava ver em vez disso** e por quê
- **Explique por que essa melhoria seria útil** para a maioria dos usuários

### Seu Primeiro Código

1. **Fork o repositório**
   ```bash
   gh repo fork seu-usuario/corais-maritimus
   ```

2. **Clone seu fork**
   ```bash
   git clone https://github.com/seu-usuario/corais-maritimus.git
   cd corais-maritimus
   ```

3. **Crie uma branch**
   ```bash
   git checkout -b feature/minha-nova-feature
   ```

4. **Instale as dependências**
   ```bash
   npm install
   ```

5. **Faça suas alterações**
   - Siga os [Guias de Estilo](#guias-de-estilo)
   - Teste suas alterações localmente

6. **Commit suas mudanças**
   ```bash
   git add .
   git commit -m "Add: descrição clara da mudança"
   ```

7. **Push para seu fork**
   ```bash
   git push origin feature/minha-nova-feature
   ```

8. **Abra um Pull Request**
   - Vá para o repositório original no GitHub
   - Clique em "New Pull Request"
   - Selecione sua branch
   - Preencha a descrição do PR

### Melhorando a Documentação

Documentação é crucial! Se você encontrar erros de digitação, informações desatualizadas ou achar que algo poderia ser explicado melhor:

- Abra um issue descrevendo o problema
- Ou envie um Pull Request com as correções

## Guias de Estilo

### Mensagens de Commit

Use mensagens de commit claras e descritivas seguindo o padrão:

```
Tipo: Descrição curta (50 caracteres ou menos)

Descrição mais detalhada, se necessário. Explique o problema que
este commit está resolvendo. Foque no porquê você está fazendo esta
mudança, não no como (o código mostra isso).

Referências para issues: #123
```

**Tipos de Commit:**
- `Add:` - Nova funcionalidade
- `Fix:` - Correção de bug
- `Update:` - Atualização de código existente
- `Docs:` - Apenas documentação
- `Style:` - Formatação, sem mudança de código
- `Refactor:` - Refatoração de código
- `Test:` - Adição ou correção de testes
- `Chore:` - Tarefas de manutenção

**Exemplos:**
```
Add: sistema de filtros na página de produtos

Implementa filtros por categoria, preço e tamanho.
Adiciona testes unitários para validação dos filtros.

Closes #42
```

```
Fix: bug no carrinho ao remover último item

O carrinho não atualizava corretamente quando o último
item era removido. Agora renderiza mensagem de carrinho vazio.

Fixes #87
```

### Código

#### JavaScript/TypeScript
- Use 2 espaços para indentação
- Use aspas simples para strings
- Use ponto e vírgula
- Nomeie variáveis de forma descritiva
- Adicione comentários para lógica complexa
- Use const por padrão, let quando necessário

```javascript
// ✅ Bom
const productName = 'Biquíni Tropical';
const calculateTotal = (items) => {
  return items.reduce((sum, item) => sum + item.price, 0);
};

// ❌ Evite
var x = 'produto';
function calc(a) {
  return a.reduce(function(s, i) { return s + i.price; }, 0);
}
```

#### CSS
- Use classes semânticas
- Prefira CSS Custom Properties (variáveis CSS)
- Organize estilos por componente
- Use mobile-first

```css
/* ✅ Bom */
.product-card {
  background: var(--surface-white);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
}

/* ❌ Evite */
.pc {
  background: #fff;
  padding: 16px;
}
```

#### Python (Scripts)
- Use 4 espaços para indentação
- Siga PEP 8
- Use type hints quando apropriado
- Adicione docstrings para funções

```python
# ✅ Bom
def generate_sku(prefix: str, number: int) -> str:
    """Gera SKU formatado: PREFIXO-NÚMERO (com 3 dígitos)."""
    return f"{prefix}-{number:03d}"

# ❌ Evite
def sku(p, n):
    return p + "-" + str(n)
```

## Precisa de Ajuda?

Se você tiver dúvidas sobre como contribuir, sinta-se à vontade para:
- Abrir uma [issue de pergunta](https://github.com/seu-usuario/corais-maritimus/issues/new)
- Entrar em contato através do site

---

Obrigado por contribuir para tornar o Corais Maritimus ainda melhor! 🏖️
