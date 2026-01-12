# 🏖️ Sistema de SKUs - Corais Maritimus

Sistema completo de geração e gerenciamento de SKUs (Stock Keeping Units) para o e-commerce Corais Maritimus.

## 📦 Arquivos do Sistema

| Arquivo | Descrição |
|---------|-----------|
| `generate_skus.py` | **Gerador principal** - Cria SKUs para todos os produtos |
| `view_skus.py` | **Visualizador interativo** - Consulta e busca SKUs |
| `products_sku_mapping.json` | **Mapeamento JSON** - Estrutura hierárquica completa |
| `products_sku_mapping.csv` | **Mapeamento CSV** - Tabela flat para planilhas |
| `SKU_GUIDE.md` | **Guia completo** - Documentação detalhada do sistema |
| `SKU_TABLE.md` | **Tabela visual** - Lista completa de todos os SKUs |
| `README_SKU.md` | Este arquivo - Guia rápido |

---

## 🚀 Início Rápido

### 1. Gerar SKUs

```bash
python3 generate_skus.py
```

**Saída:**
- `products_sku_mapping.json` (estrutura completa)
- `products_sku_mapping.csv` (tabela flat)
- Relatório no console

### 2. Visualizar SKUs

```bash
# Menu interativo
python3 view_skus.py

# Ver sumário
python3 view_skus.py summary

# Listar categoria específica
python3 view_skus.py biquinis
python3 view_skus.py maios
python3 view_skus.py saidas

# Listar produtos infantil
python3 view_skus.py infantil biquinis
python3 view_skus.py infantil maios
python3 view_skus.py infantil outros

# Buscar produto
python3 view_skus.py search "maiô 08"
python3 view_skus.py search "infantil tropical"
```

---

## 📊 Resumo do Inventário

**Total: 117 produtos**

| Categoria | Prefixo | Quantidade | Faixa SKU |
|-----------|---------|------------|-----------|
| 🩱 Biquínis Adulto | BIQ | 46 | BIQ-001 → BIQ-046 |
| 🏊 Maiôs Adulto | MAI | 29 | MAI-001 → MAI-029 |
| 👗 Saídas de Banho | SDB | 9 | SDB-001 → SDB-009 |
| 👶 Biquínis Infantil | INF-BIQ | 11 | INF-BIQ-001 → INF-BIQ-011 |
| 👶 Maiôs Infantil | INF-MAI | 11 | INF-MAI-001 → INF-MAI-011 |
| 👶 Outros Infantil | INF-UV | 11 | INF-UV-001 → INF-UV-011 |

---

## 🎯 Formato do SKU

```
PREFIXO-NÚMERO
   ↓      ↓
  BIQ   - 001
```

### Prefixos

**Adulto (3 letras):**
- `BIQ` → Biquínis
- `MAI` → Maiôs
- `SDB` → Saídas de Banho

**Infantil (Composto):**
- `INF-BIQ` → Biquínis infantil
- `INF-MAI` → Maiôs infantil
- `INF-UV` → Conjuntos/Saídas/UV infantil

### Numeração
- **3 dígitos** com zeros à esquerda
- **Sequencial** por categoria
- **Único** dentro do prefixo

---

## 💡 Exemplos

```
BIQ-001 → BIQUÍNI 01 (adulto)
MAI-015 → MAIÔ 15 (adulto)
SDB-003 → SAÍDA DE BANHO BOHO
INF-BIQ-007 → BIQUÍNI INFANTIL BOHO
INF-MAI-005 → MAIÔ INFANTIL POLKA DOT
INF-UV-002 → SAÍDA INFANTIL BORBOLETA
```

---

## 📖 Documentação Detalhada

- **`SKU_GUIDE.md`** - Guia completo com:
  - Regras do sistema
  - Exemplos de integração no site
  - Benefícios do sistema
  - Próximos passos

- **`SKU_TABLE.md`** - Tabela visual com:
  - Lista completa de todos os 117 produtos
  - Mapeamento SKU ↔ Nome ↔ ID antigo
  - Estatísticas por categoria
  - Informações de imagens

---

## 🔧 Integração no Site

### Opção 1: Adicionar SKU como atributo HTML

```html
<!-- Antes -->
<button class="add-to-cart" data-id="b1" data-name="BIQUÍNI 01">

<!-- Depois -->
<button class="add-to-cart" 
        data-id="b1" 
        data-sku="BIQ-001" 
        data-name="BIQUÍNI 01">
```

### Opção 2: Carregar mapeamento via JavaScript

```javascript
// Carregar JSON
fetch('products_sku_mapping.json')
  .then(res => res.json())
  .then(data => {
    // Usar data.biquinis, data.maios, etc.
  });
```

### Opção 3: Criar dicionário de mapeamento

```javascript
const SKU_MAP = {
  'b1': 'BIQ-001',
  'b2': 'BIQ-002',
  'm1': 'MAI-001',
  // ...
};
```

---

## 🎨 Estrutura do JSON

```json
{
  "biquinis": [
    {
      "sku": "BIQ-001",
      "old_id": "b1",
      "name": "BIQUÍNI 01",
      "image": "biquini 1.png",
      "category": "Biquíni Adulto"
    },
    ...
  ],
  "maios": [...],
  "saidas": [...],
  "infantil": {
    "biquinis": [...],
    "maios": [...],
    "outros": [...]
  },
  "summary": {
    "total_products": 117,
    "by_prefix": {...},
    "breakdown": {...}
  }
}
```

---

## ✅ Checklist de Implementação

- [x] Sistema de SKU definido e documentado
- [x] Script gerador criado (`generate_skus.py`)
- [x] Visualizador interativo criado (`view_skus.py`)
- [x] Arquivos de mapeamento gerados (JSON + CSV)
- [x] Documentação completa criada
- [ ] Atualizar HTML dos produtos com SKUs
- [ ] Adaptar sistema de carrinho
- [ ] Integrar com sistema de estoque (futuro)

---

## 🆘 Suporte

### Dúvidas Comuns

**P: Como adicionar novos produtos?**  
R: Edite `generate_skus.py`, adicione o produto na lista correspondente e execute novamente.

**P: Como buscar um produto específico?**  
R: Use `python3 view_skus.py search "termo"`

**P: Os SKUs substituem os IDs antigos?**  
R: Não necessariamente. O mapeamento mantém ambos para facilitar migração gradual.

**P: Posso personalizar os prefixos?**  
R: Sim, edite a função `generate_sku()` em `generate_skus.py`.

---

## 📞 Contato

Sistema desenvolvido para **Corais Maritimus**  
Data: 17/11/2025  
Versão: 1.0

---

**🎉 Sistema pronto para uso!**

Consulte `SKU_GUIDE.md` para documentação completa e `SKU_TABLE.md` para visualizar todos os SKUs gerados.
