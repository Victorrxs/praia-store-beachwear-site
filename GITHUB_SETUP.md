# 🚀 Guia Rápido: Publicando no GitHub

## ✅ Pré-requisitos

Antes de publicar, verifique:
- [x] Git instalado
- [x] Conta no GitHub
- [x] Número do WhatsApp configurado (ou deixar como está para testar)

## 📋 Passo a Passo

### 1. Inicializar Git (se ainda não foi feito)

```bash
cd "/Users/novo/Downloads/Programação/Sistemas/site de praia/Corais Maritimus/corais-maritimus"
git init
```

### 2. Adicionar todos os arquivos

```bash
git add .
```

### 3. Fazer o primeiro commit

```bash
git commit -m "Initial commit: Projeto Corais Maritimus E-commerce

- Site completo de moda praia
- Sistema de carrinho com localStorage
- Integração WhatsApp para checkout
- Sistema profissional de SKU (117 produtos)
- Design responsivo (mobile-first)
- Documentação completa"
```

### 4. Criar repositório no GitHub

1. Acesse https://github.com/new
2. Nome do repositório: `corais-maritimus`
3. Descrição: `🏖️ E-commerce moderno de moda praia com integração WhatsApp`
4. Público ou Privado (sua escolha)
5. **NÃO** marque "Initialize with README" (já temos um)
6. Clique em "Create repository"

### 5. Conectar com o GitHub

```bash
git remote add origin https://github.com/SEU-USUARIO/corais-maritimus.git
git branch -M main
git push -u origin main
```

**Substitua** `SEU-USUARIO` pelo seu nome de usuário do GitHub.

### 6. Verificar o Upload

1. Acesse https://github.com/SEU-USUARIO/corais-maritimus
2. Verifique se todos os arquivos foram enviados
3. Confira se o README.md está sendo exibido

## 🌐 Deploy no GitHub Pages

### Ativando GitHub Pages:

1. No repositório, vá em **Settings**
2. No menu lateral, clique em **Pages**
3. Em "Source", selecione:
   - Branch: `main`
   - Folder: `/ (root)`
4. Clique em **Save**
5. Aguarde alguns minutos

Seu site estará disponível em:
```
https://SEU-USUARIO.github.io/corais-maritimus/
```

### ⚠️ Importante para GitHub Pages

Se o site não carregar corretamente:

1. Verifique os caminhos das imagens (devem ser relativos)
2. Certifique-se que não há erros no console
3. O WhatsApp pode não abrir em alguns navegadores (normal)

## 🔧 Configurações Recomendadas

### Antes de usar em produção:

1. **Alterar número do WhatsApp**
   - Arquivo: `script.js`
   - Linha: ~118
   - Constante: `WHATSAPP_NUMBER`

2. **Adicionar suas imagens**
   - Pasta: `assets/images/`
   - Siga a estrutura existente

3. **Personalizar textos**
   - Edite os arquivos `.html`
   - Atualize descrições e nomes

4. **Configurar Analytics** (opcional)
   - Adicione Google Analytics
   - Veja `CONFIGURATION.md`

## 📝 Atualizando o Repositório

Sempre que fizer mudanças:

```bash
# Ver mudanças
git status

# Adicionar arquivos modificados
git add .

# Commit com mensagem descritiva
git commit -m "Update: descrição da mudança"

# Enviar para GitHub
git push
```

## 🎨 Personalizando o README do GitHub

O GitHub mostrará automaticamente o `README.md` na página inicial.

Para adicionar um banner personalizado:

1. Crie uma imagem de banner (1200x400px recomendado)
2. Faça upload em `assets/images/`
3. Adicione no topo do README:

```markdown
![Corais Maritimus Banner](assets/images/banner.jpg)
```

## 🔒 Segurança

### O que NÃO está no Git (protegido pelo .gitignore):

- ❌ `node_modules/`
- ❌ `.env` (configurações locais)
- ❌ `metadata.json`
- ❌ Arquivos temporários (`temp_*.html`)
- ❌ Arquivos de teste (`test_*.html`)
- ❌ Arquivos de backup (`*_backup.html`)

### O que ESTÁ no Git:

- ✅ Código fonte completo
- ✅ Documentação
- ✅ Imagens
- ✅ Scripts
- ✅ `.env.example` (sem dados sensíveis)

## 📊 Estatísticas do Projeto

Adicione badges ao README para deixar mais profissional:

```markdown
![GitHub stars](https://img.shields.io/github/stars/SEU-USUARIO/corais-maritimus)
![GitHub forks](https://img.shields.io/github/forks/SEU-USUARIO/corais-maritimus)
![GitHub issues](https://img.shields.io/github/issues/SEU-USUARIO/corais-maritimus)
```

## 🆘 Problemas Comuns

### "Permission denied"
```bash
# Configure suas credenciais do Git
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"

# Use token de acesso pessoal se necessário
# Gere em: https://github.com/settings/tokens
```

### "Failed to push"
```bash
# Sincronize com o remoto primeiro
git pull origin main --rebase
git push
```

### "Merge conflict"
```bash
# Resolva conflitos manualmente
# Depois:
git add .
git commit -m "Fix: resolve merge conflicts"
git push
```

## 📚 Próximos Passos

Após publicar no GitHub:

1. ✅ Compartilhe o link do repositório
2. ✅ Configure GitHub Pages para site ao vivo
3. ✅ Adicione colaboradores (se necessário)
4. ✅ Configure issues/projects para gerenciar tarefas
5. ✅ Considere adicionar GitHub Actions para CI/CD

## 🎉 Pronto!

Seu projeto agora está profissionalmente organizado e pronto para o GitHub!

### Links Úteis:

- [Documentação Git](https://git-scm.com/doc)
- [Guias GitHub](https://guides.github.com)
- [GitHub Pages](https://pages.github.com)
- [Markdown Guide](https://www.markdownguide.org)

---

**Criado em**: Janeiro 2026  
**Última atualização**: Janeiro 2026
