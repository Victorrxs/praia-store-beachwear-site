/**
 * EXEMPLO DE INTEGRAÇÃO - Sistema de SKUs no Site
 * Copie este código para o script.js ou crie um novo arquivo sku_integration.js
 */

// ============================================
// OPÇÃO 1: Mapeamento Estático (Mais Rápido)
// ============================================

const SKU_MAPPING = {
  // Biquínis
  'b1': 'BIQ-001', 'b2': 'BIQ-002', 'b3': 'BIQ-003', 'b4': 'BIQ-004', 'b5': 'BIQ-005',
  'b6': 'BIQ-006', 'b7': 'BIQ-007', 'b8': 'BIQ-008', 'b9': 'BIQ-009', 'b10': 'BIQ-010',
  'b11': 'BIQ-011', 'b12': 'BIQ-012', 'b13': 'BIQ-013', 'b14': 'BIQ-014', 'b15': 'BIQ-015',
  'b16': 'BIQ-016', 'b17': 'BIQ-017', 'b18': 'BIQ-018', 'b19': 'BIQ-019', 'b20': 'BIQ-020',
  'b21': 'BIQ-021', 'b22': 'BIQ-022', 'b23': 'BIQ-023', 'b24': 'BIQ-024', 'b25': 'BIQ-025',
  'b26': 'BIQ-026', 'b27': 'BIQ-027', 'b28': 'BIQ-028', 'b29': 'BIQ-029', 'b30': 'BIQ-030',
  'b31': 'BIQ-031', 'b32': 'BIQ-032', 'b33': 'BIQ-033', 'b34': 'BIQ-034', 'b35': 'BIQ-035',
  'b36': 'BIQ-036', 'b37': 'BIQ-037', 'b38': 'BIQ-038', 'b39': 'BIQ-039', 'b40': 'BIQ-040',
  'b41': 'BIQ-041', 'b42': 'BIQ-042', 'b43': 'BIQ-043', 'b44': 'BIQ-044', 'b45': 'BIQ-045', 'b46': 'BIQ-046',
  
  // Maiôs
  'm1': 'MAI-001', 'm2': 'MAI-002', 'm3': 'MAI-003', 'm4': 'MAI-004', 'm5': 'MAI-005',
  'm6': 'MAI-006', 'm7': 'MAI-007', 'm8': 'MAI-008', 'm9': 'MAI-009', 'm10': 'MAI-010',
  'm11': 'MAI-011', 'm12': 'MAI-012', 'm13': 'MAI-013', 'm14': 'MAI-014', 'm15': 'MAI-015',
  'm16': 'MAI-016', 'm17': 'MAI-017', 'm18': 'MAI-018', 'm19': 'MAI-019', 'm20': 'MAI-020',
  'm21': 'MAI-021', 'm22': 'MAI-022', 'm23': 'MAI-023', 'm24': 'MAI-024',
  'm-hover-azul': 'MAI-025', 'm-hover-azul-escuro': 'MAI-026', 
  'm-hover-branco': 'MAI-027', 'm-hover-rosa': 'MAI-028', 'm-hover-azul-laranja': 'MAI-029',
  
  // Saídas de Banho
  's1': 'SDB-001', 's2': 'SDB-002', 's3': 'SDB-003', 's4': 'SDB-004', 's5': 'SDB-005',
  's6': 'SDB-006', 's7': 'SDB-007', 's8': 'SDB-008', 's9': 'SDB-009',
  
  // Infantil
  'inf1': 'INF-BIQ-001', 'inf2': 'INF-MAI-001', 'inf3': 'INF-BIQ-002', 'inf4': 'INF-MAI-002',
  'inf5': 'INF-UV-001', 'inf6': 'INF-BIQ-003', 'inf7': 'INF-MAI-003', 'inf8': 'INF-UV-002',
  'inf9': 'INF-BIQ-004', 'inf10': 'INF-MAI-004', 'inf11': 'INF-UV-003', 'inf12': 'INF-BIQ-005',
  'inf13': 'INF-MAI-005', 'inf14': 'INF-UV-004', 'inf15': 'INF-BIQ-006', 'inf16': 'INF-MAI-006',
  'inf17': 'INF-UV-005', 'inf18': 'INF-BIQ-007', 'inf19': 'INF-MAI-007', 'inf20': 'INF-UV-006',
  'inf21': 'INF-BIQ-008', 'inf22': 'INF-MAI-008', 'inf23': 'INF-UV-007', 'inf24': 'INF-BIQ-009',
  'inf25': 'INF-MAI-009', 'inf26': 'INF-UV-008', 'inf27': 'INF-BIQ-010', 'inf28': 'INF-MAI-010',
  'inf29': 'INF-UV-009', 'inf30': 'INF-BIQ-011', 'inf31': 'INF-MAI-011', 'inf32': 'INF-UV-010',
  'inf33': 'INF-UV-011'
};

// Função auxiliar: Converter ID antigo para SKU
function getSkuFromId(oldId) {
  return SKU_MAPPING[oldId] || oldId;
}

// Exemplo de uso no carrinho
function addToCartWithSku(button) {
  const oldId = button.dataset.id;
  const productName = button.dataset.name;
  const sku = getSkuFromId(oldId);
  
  console.log('Adicionando ao carrinho:');
  console.log(`  Nome: ${productName}`);
  console.log(`  ID Antigo: ${oldId}`);
  console.log(`  SKU: ${sku}`);
  
  // Adicionar ao carrinho usando SKU
  cart.push({
    sku: sku,
    oldId: oldId,
    name: productName,
    quantity: 1
  });
  
  // Salvar no localStorage
  localStorage.setItem('cart', JSON.stringify(cart));
}

// ============================================
// OPÇÃO 2: Carregar Dinamicamente via JSON
// ============================================

let skuDatabase = null;

async function loadSkuDatabase() {
  try {
    const response = await fetch('products_sku_mapping.json');
    skuDatabase = await response.json();
    console.log('✅ Database de SKUs carregado:', skuDatabase.summary);
    return skuDatabase;
  } catch (error) {
    console.error('❌ Erro ao carregar SKUs:', error);
    return null;
  }
}

// Buscar produto por ID antigo
function findProductBySku(oldId) {
  if (!skuDatabase) {
    console.warn('Database ainda não carregado');
    return null;
  }
  
  // Buscar em todas as categorias
  const allProducts = [
    ...skuDatabase.biquinis,
    ...skuDatabase.maios,
    ...skuDatabase.saidas,
    ...skuDatabase.infantil.biquinis,
    ...skuDatabase.infantil.maios,
    ...skuDatabase.infantil.outros
  ];
  
  return allProducts.find(p => p.old_id === oldId);
}

// ============================================
// OPÇÃO 3: Adicionar SKU aos Botões no DOM
// ============================================

function enrichProductsWithSku() {
  const buttons = document.querySelectorAll('.add-to-cart[data-id]');
  
  buttons.forEach(button => {
    const oldId = button.dataset.id;
    const sku = getSkuFromId(oldId);
    
    // Adicionar SKU como data attribute
    button.dataset.sku = sku;
    
    // Opcional: adicionar badge visual
    const skuBadge = document.createElement('span');
    skuBadge.className = 'sku-badge';
    skuBadge.textContent = sku;
    skuBadge.style.cssText = `
      display: inline-block;
      font-size: 0.7rem;
      padding: 2px 6px;
      background: #2D3748;
      color: white;
      border-radius: 4px;
      margin-left: 8px;
    `;
    
    // Opcional: adicionar ao card do produto
    const productCard = button.closest('.product-card');
    if (productCard && !productCard.querySelector('.sku-badge')) {
      const productInfo = productCard.querySelector('.product-info');
      if (productInfo) {
        productInfo.insertBefore(skuBadge, button);
      }
    }
  });
  
  console.log(`✅ ${buttons.length} produtos enriquecidos com SKUs`);
}

// ============================================
// INICIALIZAÇÃO
// ============================================

// Carregar ao abrir a página
document.addEventListener('DOMContentLoaded', async () => {
  console.log('🚀 Inicializando sistema de SKUs...');
  
  // Opção 1: Usar mapeamento estático (recomendado para performance)
  enrichProductsWithSku();
  
  // Opção 2: Carregar database completo (mais flexível)
  // await loadSkuDatabase();
  
  console.log('✅ Sistema de SKUs pronto!');
});

// ============================================
// EXEMPLO: Sistema de Relatório
// ============================================

function generateInventoryReport() {
  const categories = {
    'BIQ': { name: 'Biquínis', count: 0 },
    'MAI': { name: 'Maiôs', count: 0 },
    'SDB': { name: 'Saídas', count: 0 },
    'INF-BIQ': { name: 'Biquínis Infantil', count: 0 },
    'INF-MAI': { name: 'Maiôs Infantil', count: 0 },
    'INF-UV': { name: 'Outros Infantil', count: 0 }
  };
  
  // Contar produtos por categoria
  Object.values(SKU_MAPPING).forEach(sku => {
    if (sku.startsWith('INF-BIQ')) categories['INF-BIQ'].count++;
    else if (sku.startsWith('INF-MAI')) categories['INF-MAI'].count++;
    else if (sku.startsWith('INF-UV')) categories['INF-UV'].count++;
    else if (sku.startsWith('BIQ')) categories['BIQ'].count++;
    else if (sku.startsWith('MAI')) categories['MAI'].count++;
    else if (sku.startsWith('SDB')) categories['SDB'].count++;
  });
  
  console.log('📊 Relatório de Inventário:');
  console.table(categories);
  
  return categories;
}

// ============================================
// EXEMPLO: Validação de SKU
// ============================================

function isValidSku(sku) {
  const patterns = [
    /^BIQ-\d{3}$/,      // BIQ-001
    /^MAI-\d{3}$/,      // MAI-001
    /^SDB-\d{3}$/,      // SDB-001
    /^INF-BIQ-\d{3}$/,  // INF-BIQ-001
    /^INF-MAI-\d{3}$/,  // INF-MAI-001
    /^INF-UV-\d{3}$/    // INF-UV-001
  ];
  
  return patterns.some(pattern => pattern.test(sku));
}

// Exemplo de uso
console.log(isValidSku('BIQ-001')); // true
console.log(isValidSku('MAI-999')); // true
console.log(isValidSku('INVALID')); // false

// ============================================
// EXPORT (se usando módulos ES6)
// ============================================

// export { SKU_MAPPING, getSkuFromId, loadSkuDatabase, findProductBySku, enrichProductsWithSku };
