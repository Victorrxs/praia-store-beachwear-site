#!/usr/bin/env python3
"""
Visualizador Rápido de SKUs - Corais Maritimus
Permite consultar SKUs por categoria, buscar por nome/ID antigo, e listar produtos
"""

import json
import sys

def load_data():
    """Carrega os dados do mapeamento de SKUs."""
    try:
        with open('products_sku_mapping.json', 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        print("❌ Erro: Arquivo 'products_sku_mapping.json' não encontrado.")
        print("   Execute 'python3 generate_skus.py' primeiro.")
        sys.exit(1)

def list_by_category(data: dict, category: str):
    """Lista produtos por categoria."""
    print(f"\n📋 Categoria: {category.upper()}")
    print("=" * 80)
    
    if category == "biquinis":
        products = data["biquinis"]
    elif category == "maios":
        products = data["maios"]
    elif category == "saidas":
        products = data["saidas"]
    elif category == "infantil-biquinis":
        products = data["infantil"]["biquinis"]
    elif category == "infantil-maios":
        products = data["infantil"]["maios"]
    elif category == "infantil-outros":
        products = data["infantil"]["outros"]
    else:
        print(f"❌ Categoria inválida: {category}")
        return
    
    for p in products:
        hover = " [HOVER]" if "Hover" in p.get('category', '') else ""
        print(f"{p['sku']:12} → {p['name']:40} (ID: {p['old_id']}){hover}")
    
    print(f"\nTotal: {len(products)} produtos")

def search_product(data: dict, query: str):
    """Busca produto por nome ou ID antigo."""
    query_lower = query.lower()
    results = []
    
    # Flatten all products
    all_products = []
    all_products.extend(data["biquinis"])
    all_products.extend(data["maios"])
    all_products.extend(data["saidas"])
    all_products.extend(data["infantil"]["biquinis"])
    all_products.extend(data["infantil"]["maios"])
    all_products.extend(data["infantil"]["outros"])
    
    # Search
    for p in all_products:
        if (query_lower in p['name'].lower() or 
            query_lower in p['old_id'].lower() or
            query_lower in p['sku'].lower()):
            results.append(p)
    
    if not results:
        print(f"\n❌ Nenhum produto encontrado para: '{query}'")
        return
    
    print(f"\n🔍 Resultados da busca: '{query}'")
    print("=" * 80)
    for p in results:
        print(f"{p['sku']:12} → {p['name']:40} (ID antigo: {p['old_id']})")
        print(f"             Categoria: {p['category']} | Imagem: {p['image']}")
        print()

def show_summary(data: dict):
    """Exibe sumário geral."""
    summary = data['summary']
    
    print("\n📊 SUMÁRIO GERAL - CORAIS MARITIMUS")
    print("=" * 80)
    print(f"Total de Produtos: {summary['total_products']}")
    print()
    print("Por Categoria:")
    print(f"  🩱 Biquínis Adulto (BIQ):        {summary['breakdown']['biquinis_adulto']:3} produtos")
    print(f"  🏊 Maiôs Adulto (MAI):           {summary['breakdown']['maios_adulto']:3} produtos")
    print(f"  👗 Saídas de Banho (SDB):        {summary['breakdown']['saidas_banho']:3} produtos")
    print(f"  👶 Biquínis Infantil (INF-BIQ):  {summary['breakdown']['infantil_biquinis']:3} produtos")
    print(f"  👶 Maiôs Infantil (INF-MAI):     {summary['breakdown']['infantil_maios']:3} produtos")
    print(f"  👶 Outros Infantil (INF-UV):     {summary['breakdown']['infantil_outros']:3} produtos")
    print()
    print("Faixas de SKU:")
    for prefix, count in summary['by_prefix'].items():
        if count > 0:
            print(f"  {prefix:8} → {prefix}-001 a {prefix}-{count:03d}")

def interactive_menu():
    """Menu interativo."""
    data = load_data()
    
    while True:
        print("\n" + "=" * 80)
        print("🏖️  VISUALIZADOR DE SKUs - CORAIS MARITIMUS")
        print("=" * 80)
        print("\nOpções:")
        print("  1. Ver sumário geral")
        print("  2. Listar biquínis adulto (BIQ)")
        print("  3. Listar maiôs adulto (MAI)")
        print("  4. Listar saídas de banho (SDB)")
        print("  5. Listar biquínis infantil (INF-BIQ)")
        print("  6. Listar maiôs infantil (INF-MAI)")
        print("  7. Listar outros infantil (INF-UV)")
        print("  8. Buscar produto (por nome ou ID)")
        print("  0. Sair")
        
        choice = input("\nEscolha uma opção: ").strip()
        
        if choice == "0":
            print("\n👋 Até logo!")
            break
        elif choice == "1":
            show_summary(data)
        elif choice == "2":
            list_by_category(data, "biquinis")
        elif choice == "3":
            list_by_category(data, "maios")
        elif choice == "4":
            list_by_category(data, "saidas")
        elif choice == "5":
            list_by_category(data, "infantil-biquinis")
        elif choice == "6":
            list_by_category(data, "infantil-maios")
        elif choice == "7":
            list_by_category(data, "infantil-outros")
        elif choice == "8":
            query = input("Digite o termo de busca: ").strip()
            if query:
                search_product(data, query)
        else:
            print("\n❌ Opção inválida!")
        
        input("\nPressione ENTER para continuar...")

def main():
    """Função principal."""
    if len(sys.argv) > 1:
        # Modo linha de comando
        data = load_data()
        command = sys.argv[1].lower()
        
        if command == "summary":
            show_summary(data)
        elif command == "search" and len(sys.argv) > 2:
            query = " ".join(sys.argv[2:])
            search_product(data, query)
        elif command in ["biquinis", "maios", "saidas"]:
            list_by_category(data, command)
        elif command == "infantil" and len(sys.argv) > 2:
            subcategory = sys.argv[2].lower()
            list_by_category(data, f"infantil-{subcategory}")
        else:
            print("Uso:")
            print("  python3 view_skus.py                    # Menu interativo")
            print("  python3 view_skus.py summary            # Ver sumário")
            print("  python3 view_skus.py biquinis           # Listar biquínis")
            print("  python3 view_skus.py maios              # Listar maiôs")
            print("  python3 view_skus.py saidas             # Listar saídas")
            print("  python3 view_skus.py infantil biquinis  # Listar biquínis infantil")
            print("  python3 view_skus.py infantil maios     # Listar maiôs infantil")
            print("  python3 view_skus.py infantil outros    # Listar outros infantil")
            print("  python3 view_skus.py search TERMO       # Buscar produto")
    else:
        # Modo interativo
        interactive_menu()

if __name__ == "__main__":
    main()
