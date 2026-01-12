# 🏖️ Sistema de SKUs - Corais Maritimus

## 📋 Visão Geral

Sistema completo de geração de SKUs (Unidades de Manutenção de Estoque) para o e-commerce Corais Maritimus, seguindo nomenclatura hierárquica e organizada.

---

## 🎯 Formato do SKU

```
PREFIXO-NÚMERO
```

### Regras de Prefixo

#### Produtos Adulto (3 letras)
- **BIQ**: Biquínis adulto
- **MAI**: Maiôs adulto  
- **SDB**: Saídas de Banho

#### Produtos Infantil (Prefixo composto)
- **INF-BIQ**: Biquínis infantil
- **INF-MAI**: Maiôs infantil
- **INF-UV**: Conjuntos, saídas e roupas UV infantil

### Regras de Numeração
- **3 dígitos** com zeros à esquerda (001-999)
- **Sequencial** por prefixo
- **Único** dentro de cada categoria

---

## 📊 Resumo do Inventário

| Categoria | Prefixo | Quantidade | Faixa SKU |
|-----------|---------|------------|-----------|
| Biquínis Adulto | BIQ | 46 | BIQ-001 a BIQ-046 |
| Maiôs Adulto | MAI | 29* | MAI-001 a MAI-029 |
| Saídas de Banho | SDB | 9 | SDB-001 a SDB-009 |
| Biquínis Infantil | INF-BIQ | 11 | INF-BIQ-001 a INF-BIQ-011 |
| Maiôs Infantil | INF-MAI | 11 | INF-MAI-001 a INF-MAI-011 |
| Outros Infantil | INF-UV | 11 | INF-UV-001 a INF-UV-011 |
| **TOTAL** | | **117** | |

\* _Inclui 5 variantes hover (MAI-025 a MAI-029)_

---

## 📝 Exemplos de SKUs Gerados

### Biquínis Adulto (BIQ)
```
BIQ-001 → BIQUÍNI 01 (id antigo: b1)
BIQ-002 → BIQUÍNI 02 (id antigo: b2)
BIQ-003 → BIQUÍNI 03 (id antigo: b3)
...
BIQ-046 → BIQUÍNI 46 (id antigo: b46)
```

### Maiôs Adulto (MAI)
```
MAI-001 → MAIÔ 01 (id antigo: m1)
MAI-002 → MAIÔ 02 (id antigo: m2)
...
MAI-024 → MAIÔ 24 (id antigo: m24)
MAI-025 → MAIÔ AZUL (id antigo: m-hover-azul) [HOVER VARIANT]
MAI-026 → MAIÔ AZUL ESCURO (id antigo: m-hover-azul-escuro) [HOVER VARIANT]
...
MAI-029 → MAIÔ AZUL COR LARANJA (id antigo: m-hover-azul-laranja) [HOVER VARIANT]
```

### Saídas de Banho (SDB)
```
SDB-001 → SAÍDA DE BANHO ELEGANTE (id antigo: s1)
SDB-002 → SAÍDA DE BANHO TROPICAL (id antigo: s2)
SDB-003 → SAÍDA DE BANHO BOHO (id antigo: s3)
...
SDB-009 → SAÍDA DE BANHO PREMIUM (id antigo: s9)
```

### Produtos Infantil

#### Biquínis Infantil (INF-BIQ)
```
INF-BIQ-001 → BIQUÍNI INFANTIL COLORIDO (id antigo: inf1)
INF-BIQ-002 → BIQUÍNI INFANTIL FLORAL (id antigo: inf3)
INF-BIQ-003 → BIQUÍNI INFANTIL FRUTAS (id antigo: inf6)
...
INF-BIQ-011 → BIQUÍNI INFANTIL GLITTER (id antigo: inf30)
```

#### Maiôs Infantil (INF-MAI)
```
INF-MAI-001 → MAIÔ INFANTIL TROPICAL (id antigo: inf2)
INF-MAI-002 → MAIÔ INFANTIL UNICÓRNIO (id antigo: inf4)
INF-MAI-003 → MAIÔ INFANTIL ARCO-ÍRIS (id antigo: inf7)
...
INF-MAI-011 → MAIÔ INFANTIL MAGIC (id antigo: inf31)
```

#### Conjuntos e Saídas Infantil (INF-UV)
```
INF-UV-001 → CONJUNTO INFANTIL SEREIA (id antigo: inf5)
INF-UV-002 → SAÍDA INFANTIL BORBOLETA (id antigo: inf8)
INF-UV-003 → CONJUNTO INFANTIL CORAL (id antigo: inf11)
...
INF-UV-011 → CONJUNTO INFANTIL PARADISE (id antigo: inf33)
```

---

## 🚀 Como Usar

### 1. Executar o Gerador

```bash
cd "/Users/novo/Downloads/Sistemas/site de praia/Corais Maritimus/corais-maritimus"
python3 generate_skus.py
```

### 2. Arquivos Gerados

#### `products_sku_mapping.json`
Estrutura hierárquica completa com todos os produtos organizados por categoria:
```json
{
  "biquinis": [...],
  "maios": [...],
  "saidas": [...],
  "infantil": {
    "biquinis": [...],
    "maios": [...],
    "outros": [...]
  },
  "summary": {...}
}
```

#### `products_sku_mapping.csv`
Tabela flat para importação em planilhas/databases:
```csv
sku,old_id,name,image,category
BIQ-001,b1,BIQUÍNI 01,biquini 1.png,Biquíni Adulto
BIQ-002,b2,BIQUÍNI 02,biquini 2.png,Biquíni Adulto
...
```

---

## 🔧 Integração no Site

### Opção 1: Atualizar data-id no HTML

Substituir os IDs antigos pelos novos SKUs nos botões:

**Antes:**
```html
<button class="add-to-cart" data-id="b1" data-name="BIQUÍNI 01">
```

**Depois:**
```html
<button class="add-to-cart" data-id="BIQ-001" data-name="BIQUÍNI 01" data-sku="BIQ-001">
```

### Opção 2: Criar Mapeamento JavaScript

Adicionar no `script.js`:

```javascript
// Mapeamento de IDs antigos para SKUs
const SKU_MAP = {
  'b1': 'BIQ-001',
  'b2': 'BIQ-002',
  'm1': 'MAI-001',
  's1': 'SDB-001',
  'inf1': 'INF-BIQ-001',
  // ... resto do mapeamento
};

// Usar ao adicionar ao carrinho
function addToCart(oldId) {
  const sku = SKU_MAP[oldId] || oldId;
  // Lógica de carrinho usando SKU
}
```

### Opção 3: Carregar via JSON

```javascript
// Carregar mapeamento dinamicamente
fetch('products_sku_mapping.json')
  .then(res => res.json())
  .then(data => {
    // Usar data.biquinis, data.maios, etc.
  });
```

---

## 📦 Benefícios do Sistema de SKU

✅ **Organização**: Produtos agrupados por categoria clara  
✅ **Escalabilidade**: Suporta até 999 produtos por categoria  
✅ **Rastreabilidade**: Fácil identificar tipo de produto pelo prefixo  
✅ **Profissionalismo**: Sistema padronizado para e-commerce  
✅ **Integração**: Pronto para ERPs, sistemas de estoque, etc.  

---

## 🎨 Estrutura de Categorias

```
Corais Maritimus (117 produtos)
│
├── Adulto (84 produtos)
│   ├── Biquínis (46) → BIQ-001 a BIQ-046
│   ├── Maiôs (29) → MAI-001 a MAI-029
│   └── Saídas (9) → SDB-001 a SDB-009
│
└── Infantil (33 produtos)
    ├── Biquínis (11) → INF-BIQ-001 a INF-BIQ-011
    ├── Maiôs (11) → INF-MAI-001 a INF-MAI-011
    └── Outros (11) → INF-UV-001 a INF-UV-011
```

---

## 📧 Próximos Passos

1. ✅ SKUs gerados e mapeados
2. ⏳ Atualizar HTML dos produtos com novos SKUs
3. ⏳ Adaptar sistema de carrinho para usar SKUs
4. ⏳ Integrar com sistema de estoque (futuro)
5. ⏳ Adicionar SKUs em etiquetas/embalagens (físico)

---

## 📄 Arquivos do Sistema

| Arquivo | Descrição |
|---------|-----------|
| `generate_skus.py` | Script gerador de SKUs |
| `products_sku_mapping.json` | Mapeamento completo em JSON |
| `products_sku_mapping.csv` | Mapeamento em CSV flat |
| `SKU_GUIDE.md` | Este documento (guia) |

---

**Gerado em:** 17/11/2025  
**Sistema:** Corais Maritimus E-commerce  
**Versão:** 1.0
