# 📁 Guia de Organização das Imagens por Categoria

## 🎯 Estrutura de Pastas Criada

```
assets/images/products/
├── bikinis/           ← Imagens de biquínis
│   ├── bikini_01.jpg
│   ├── bikini_02.jpg
│   ├── bikini_03.jpg
│   ├── bikini_04.jpg
│   ├── bikini_05.jpg
│   └── bikini_06.jpg
├── maios/             ← Imagens de maiôs
│   ├── maio_01.jpg
│   ├── maio_02.jpg
│   ├── maio_03.jpg
│   ├── maio_04.jpg
│   ├── maio_05.jpg
│   └── maio_06.jpg
└── vestidos/          ← Imagens de vestidos
    ├── vestido_01.jpg
    ├── vestido_02.jpg
    ├── vestido_03.jpg
    └── vestido_04.jpg
```

## 🏷️ Produtos Cadastrados por Seção

### 👙 BIQUÍNIS (6 produtos)
1. **BIQUÍNI CORTININHA CLÁSSICO** - R$ 398,00 - `bikini_01.jpg`
2. **BIQUÍNI TOP FAIXA** - R$ 358,00 - `bikini_02.jpg`
3. **BIQUÍNI TRIÂNGULO AJUSTÁVEL** - R$ 428,00 - `bikini_03.jpg`
4. **BIQUÍNI HOT PANTS** - R$ 468,00 - `bikini_04.jpg`
5. **BIQUÍNI FRENTE ÚNICA** - R$ 398,00 - `bikini_05.jpg`
6. **BIQUÍNI CUT OUT** - R$ 438,00 - `bikini_06.jpg`

### 🩱 MAIÔS (6 produtos)
1. **MAIÔ DECOTE PROFUNDO** - R$ 598,00 - `maio_01.jpg`
2. **MAIÔ LATERAL FRANZIDA** - R$ 548,00 - `maio_02.jpg`
3. **MAIÔ COSTAS CRUZADAS** - R$ 628,00 - `maio_03.jpg`
4. **MAIÔ VINTAGE RETRO** - R$ 568,00 - `maio_04.jpg`
5. **MAIÔ TOMARA QUE CAIA** - R$ 598,00 - `maio_05.jpg`
6. **MAIÔ SPORT FUNCIONAL** - R$ 648,00 - `maio_06.jpg`

### 👗 VESTIDOS (4 produtos)
1. **VESTIDO MIDI FLUIDO** - R$ 798,00 - `vestido_01.jpg`
2. **VESTIDO CHEMISE LONGO** - R$ 898,00 - `vestido_02.jpg`
3. **VESTIDO CURTO ALÇAS** - R$ 648,00 - `vestido_03.jpg`
4. **VESTIDO ENVELOPE TRANSPASSADO** - R$ 748,00 - `vestido_04.jpg`

## 📐 Especificações das Imagens

### **Dimensões Recomendadas:**
- **Largura:** 600px - 1000px
- **Altura:** 800px - 1200px
- **Aspect Ratio:** 3:4 (portrait)
- **Formato:** JPG ou PNG
- **Qualidade:** 80-90% (balance entre qualidade e peso)

### **Características Visuais:**
- Produto centralizado na imagem
- Fundo neutro ou ambiente clean
- Boa iluminação
- Modelo usando a peça (preferível)
- Ângulo frontal principal

## 🎨 Nomenclatura Padrão

### **Padrão de Nomes:**
```
[categoria]_[numero].jpg

Exemplos:
bikini_01.jpg    ← Primeiro biquíni
maio_03.jpg      ← Terceiro maiô
vestido_02.jpg   ← Segundo vestido
```

### **Regras de Nomenclatura:**
- ✅ Sempre minúsculo
- ✅ Usar underscore (_) para separar
- ✅ Números com dois dígitos (01, 02, 03...)
- ✅ Extensão .jpg
- ❌ Não usar espaços
- ❌ Não usar caracteres especiais (ç, ã, é)
- ❌ Não usar acentos

## 🔗 Links de Navegação Atualizados

### **Menu Desktop/Mobile:**
- LANÇAMENTOS → `#lancamentos`
- BIQUÍNIS → `#biquinis`
- MAIÔS → `#maios`
- VESTIDOS → `#vestidos`

### **IDs das Seções:**
```html
<section id="lancamentos">   ← Seção de lançamentos
<section id="biquinis">      ← Seção de biquínis
<section id="maios">         ← Seção de maiôs
<section id="vestidos">      ← Seção de vestidos
```

## 🎯 Como Adicionar Novas Imagens

### **Passo 1: Preparar a Imagem**
1. Redimensionar para 600-800px de largura
2. Manter aspect ratio 3:4
3. Otimizar qualidade (80-90%)
4. Salvar como JPG

### **Passo 2: Nomear Corretamente**
```
bikini_07.jpg    ← Para o 7º biquíni
maio_07.jpg      ← Para o 7º maiô
vestido_05.jpg   ← Para o 5º vestido
```

### **Passo 3: Colocar na Pasta Correta**
```
📁 assets/images/products/bikinis/bikini_07.jpg
📁 assets/images/products/maios/maio_07.jpg
📁 assets/images/products/vestidos/vestido_05.jpg
```

### **Passo 4: Adicionar ao HTML (opcional)**
Se quiser adicionar mais produtos, me avise que eu adiciono o código HTML correspondente.

## 🛠️ Funcionalidades Implementadas

### **✅ Carrossel Responsivo**
- Navegação com setas
- Scroll horizontal em mobile
- Grid responsivo (2 col mobile, 4 col desktop)

### **✅ Botão Adicionar ao Carrinho**
- Integrado com sistema de carrinho existente
- IDs únicos para cada produto
- Dados estruturados (nome, preço, imagem)

### **✅ Design Harmonioso**
- Cores alternadas (bege/branco) para seções
- Transições suaves
- Hover effects
- Responsive design

### **✅ Navegação Funcional**
- Links do menu apontam para seções corretas
- Scroll suave entre seções
- Menu mobile atualizado

## 🚀 Próximos Passos

1. **Adicione suas imagens** nas pastas correspondentes
2. **Teste a navegação** clicando nos links do menu
3. **Verifique a responsividade** em diferentes tamanhos de tela
4. **Me avise** se precisar ajustar nomes ou adicionar mais produtos

---

**📌 Importante:** Mantenha a nomenclatura exata dos arquivos para que as imagens apareçam corretamente no site!

**🎯 Resultado:** Site organizado por categorias, com navegação funcional e layout profissional! 🌊✨