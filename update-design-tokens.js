/**
 * Script para aplicar design tokens em todo o código
 * Execute: node update-design-tokens.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Mapeamento de cores antigas para tokens CSS
const colorMappings = {
    // Cores principais
    '#FF8C00': 'var(--primary)',
    '#FF6600': 'var(--primary-dark)',
    '#FFA500': 'var(--accent-orange)',
    '#FF5500': 'var(--warning)',
    '#FF7700': 'var(--accent-orange)',
    '#FF9900': 'var(--accent-orange)',
    
    // Cores de texto
    '#2c2c2d': 'var(--text-primary)',
    '#1a1a1a': 'var(--text-primary)',
    '#595754': 'var(--text-secondary)',
    '#666': 'var(--text-secondary)',
    '#333': 'var(--text-primary)',
    
    // Cores de superfície
    '#ffffff': 'var(--surface-white)',
    '#fff': 'var(--surface-white)',
    'white': 'var(--surface-white)',
    'rgba(255, 255, 255, 0.95)': 'var(--surface-light)',
    
    // Cores de borda
    'rgba(0, 0, 0, 0.1)': 'var(--border)',
    'rgba(0, 0, 0, 0.05)': 'var(--border)',
    '#d1b890': 'var(--border-accent)',
    
    // Cores específicas
    '#22C55E': 'var(--success)',
    '#16A34A': 'var(--success-dark)',
    '#DC2626': 'var(--danger)',
    '#B91C1C': 'var(--danger-dark)',
    '#991B1B': 'var(--danger-darker)',
    '#0080FF': 'var(--info)',
    '#0066CC': 'var(--info-dark)',
    
    // Cores do oceano/praia
    '#06b6d4': 'var(--accent-teal)',
    '#0891b2': 'var(--accent-teal-dark)',
    '#34a3d4': 'var(--accent-teal)',
    '#3b82f6': 'var(--accent-blue)',
};

// Gradientes para substituir
const gradientMappings = {
    'linear-gradient(135deg, #FF8C00 0%, #FF6600 100%)': 'var(--gradient-warm)',
    'linear-gradient(135deg, #FF8C00, #FFA500)': 'var(--gradient-warm)',
    'linear-gradient(135deg, #FF6600, #FF8C00, #FFA500)': 'var(--gradient-warm)',
    'linear-gradient(135deg, #FF5500, #FF7700, #FF9900)': 'var(--gradient-warm)',
    'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)': 'var(--gradient-ocean)',
    'linear-gradient(135deg, #0080FF, #0066CC)': 'var(--gradient-ocean)',
    'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)': 'var(--gradient-success)',
    'linear-gradient(90deg, #DC2626, #B91C1C, #991B1B, #B91C1C, #DC2626)': 'var(--gradient-danger)',
};

// Box shadows para substituir
const shadowMappings = {
    '0 8px 32px rgba(0, 0, 0, 0.1)': 'var(--shadow-lg)',
    '0 4px 30px rgba(0, 0, 0, 0.1)': 'var(--shadow-md)',
    '0 2px 10px rgba(0, 0, 0, 0.1)': 'var(--shadow-sm)',
    '0 1px 3px rgba(0, 0, 0, 0.1)': 'var(--shadow-xs)',
};

// Transitions para substituir
const transitionMappings = {
    'color 0.3s ease': 'color var(--transition)',
    'all 0.3s ease': 'all var(--transition)',
    'transform 0.3s ease': 'transform var(--transition)',
    'opacity 0.3s ease': 'opacity var(--transition)',
    '0.3s ease': 'var(--transition)',
};

// Função para processar um arquivo
function processFile(filePath) {
    console.log(`Processando: ${filePath}`);
    
    let content = fs.readFileSync(filePath, 'utf8');
    let hasChanges = false;
    
    // Substituir cores
    Object.entries(colorMappings).forEach(([oldColor, newToken]) => {
        const regex = new RegExp(oldColor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
        if (content.includes(oldColor)) {
            content = content.replace(regex, newToken);
            hasChanges = true;
            console.log(`  ✓ Substituído ${oldColor} → ${newToken}`);
        }
    });
    
    // Substituir gradientes
    Object.entries(gradientMappings).forEach(([oldGradient, newToken]) => {
        if (content.includes(oldGradient)) {
            content = content.replace(new RegExp(oldGradient.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newToken);
            hasChanges = true;
            console.log(`  ✓ Substituído gradiente → ${newToken}`);
        }
    });
    
    // Substituir box shadows
    Object.entries(shadowMappings).forEach(([oldShadow, newToken]) => {
        if (content.includes(oldShadow)) {
            content = content.replace(new RegExp(oldShadow.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newToken);
            hasChanges = true;
            console.log(`  ✓ Substituído shadow → ${newToken}`);
        }
    });
    
    // Substituir transitions
    Object.entries(transitionMappings).forEach(([oldTransition, newToken]) => {
        if (content.includes(oldTransition)) {
            content = content.replace(new RegExp(oldTransition.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newToken);
            hasChanges = true;
            console.log(`  ✓ Substituído transition → ${newToken}`);
        }
    });
    
    if (hasChanges) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`  ✅ Arquivo atualizado!`);
    } else {
        console.log(`  ⏭️  Nenhuma alteração necessária`);
    }
}

// Arquivos para processar
const filesToProcess = [
    'index.html',
    'biquinis.html',
    'maios.html',
    'vestidos.html',
    'infantil.html',
    'script.js',
    'cart-animation.js'
];

console.log('🎨 Iniciando aplicação de design tokens...\n');

filesToProcess.forEach(fileName => {
    const filePath = path.join(__dirname, fileName);
    if (fs.existsSync(filePath)) {
        processFile(filePath);
    } else {
        console.log(`⚠️  Arquivo não encontrado: ${fileName}`);
    }
    console.log(''); // Linha em branco
});

console.log('✨ Aplicação de design tokens concluída!');
console.log('\n📋 Próximos passos:');
console.log('1. Revisar as alterações nos arquivos');
console.log('2. Testar a aplicação em diferentes dispositivos');
console.log('3. Verificar se todas as cores estão consistentes');
console.log('4. Executar testes de acessibilidade');