#!/usr/bin/env python3
"""
SKU Generator for Corais Maritimus E-commerce
Gera SKUs únicos seguindo sistema hierárquico de categorias

Formato: PREFIXO-NÚMERO
- PREFIXO: 3 letras para adulto (BIQ, MAI, SDB) ou composto para infantil (INF-BIQ, INF-MAI, INF-UV)
- NÚMERO: 3 dígitos com zeros à esquerda (001-999)
"""

import json
import csv
from typing import Dict, List

# ===== DEFINIÇÃO DE PRODUTOS =====

BIKINIS = [
    {"id": "b1", "name": "BIQUÍNI 01", "image": "biquini 1.png"},
    {"id": "b2", "name": "BIQUÍNI 02", "image": "biquini 2.png"},
    {"id": "b3", "name": "BIQUÍNI 03", "image": "biquini 3.png"},
    {"id": "b4", "name": "BIQUÍNI 04", "image": "biquini 4.png"},
    {"id": "b5", "name": "BIQUÍNI 05", "image": "biquini 5.png"},
    {"id": "b6", "name": "BIQUÍNI 06", "image": "biquini 6.png"},
    {"id": "b7", "name": "BIQUÍNI 07", "image": "biquini 7.png"},
    {"id": "b8", "name": "BIQUÍNI 08", "image": "biquini 8.png"},
    {"id": "b9", "name": "BIQUÍNI 09", "image": "biquini 9.png"},
    {"id": "b10", "name": "BIQUÍNI 10", "image": "biquini 10.png"},
    {"id": "b11", "name": "BIQUÍNI 11", "image": "biquini 11.png"},
    {"id": "b12", "name": "BIQUÍNI 12", "image": "biquini 12.png"},
    {"id": "b13", "name": "BIQUÍNI 13", "image": "biquini 13.png"},
    {"id": "b14", "name": "BIQUÍNI 14", "image": "biquini 14.png"},
    {"id": "b15", "name": "BIQUÍNI 15", "image": "biquini 15.png"},
    {"id": "b16", "name": "BIQUÍNI 16", "image": "biquini 16.png"},
    {"id": "b17", "name": "BIQUÍNI 17", "image": "biquini 17.png"},
    {"id": "b18", "name": "BIQUÍNI 18", "image": "biquini 18.png"},
    {"id": "b19", "name": "BIQUÍNI 19", "image": "biquini 19.png"},
    {"id": "b20", "name": "BIQUÍNI 20", "image": "biquini 20.png"},
    {"id": "b21", "name": "BIQUÍNI 21", "image": "biquini 21.png"},
    {"id": "b22", "name": "BIQUÍNI 22", "image": "biquini 22.png"},
    {"id": "b23", "name": "BIQUÍNI 23", "image": "biquini 23.png"},
    {"id": "b24", "name": "BIQUÍNI 24", "image": "biquini 24.png"},
    {"id": "b25", "name": "BIQUÍNI 25", "image": "biquini 25.png"},
    {"id": "b26", "name": "BIQUÍNI 26", "image": "biquini 26.png"},
    {"id": "b27", "name": "BIQUÍNI 27", "image": "biquini 27.png"},
    {"id": "b28", "name": "BIQUÍNI 28", "image": "biquini 28.png"},
    {"id": "b29", "name": "BIQUÍNI 29", "image": "biquini 29.png"},
    {"id": "b30", "name": "BIQUÍNI 30", "image": "biquini 30.png"},
    {"id": "b31", "name": "BIQUÍNI 31", "image": "biquini 31.png"},
    {"id": "b32", "name": "BIQUÍNI 32", "image": "biquini 32.png"},
    {"id": "b33", "name": "BIQUÍNI 33", "image": "biquini 33.png"},
    {"id": "b34", "name": "BIQUÍNI 34", "image": "biquini 34.png"},
    {"id": "b35", "name": "BIQUÍNI 35", "image": "biquini 35.png"},
    {"id": "b36", "name": "BIQUÍNI 36", "image": "biquini 36.png"},
    {"id": "b37", "name": "BIQUÍNI 37", "image": "biquini 37.png"},
    {"id": "b38", "name": "BIQUÍNI 38", "image": "biquini 38.png"},
    {"id": "b39", "name": "BIQUÍNI 39", "image": "biquini 39.png"},
    {"id": "b40", "name": "BIQUÍNI 40", "image": "biquini 40.png"},
    {"id": "b41", "name": "BIQUÍNI 41", "image": "biquini 41.png"},
    {"id": "b42", "name": "BIQUÍNI 42", "image": "biquini 42.png"},
    {"id": "b43", "name": "BIQUÍNI 43", "image": "biquini 43.png"},
    {"id": "b44", "name": "BIQUÍNI 44", "image": "biquini 44.png"},
    {"id": "b45", "name": "BIQUÍNI 45", "image": "biquini 45.jpg"},
    {"id": "b46", "name": "BIQUÍNI 46", "image": "biquini 46.jpg"},
]

MAIOS = [
    {"id": "m1", "name": "MAIÔ 01", "image": "maio 1.png"},
    {"id": "m2", "name": "MAIÔ 02", "image": "maio 2.png"},
    {"id": "m3", "name": "MAIÔ 03", "image": "maio 3.png"},
    {"id": "m4", "name": "MAIÔ 04", "image": "maio 4.png"},
    {"id": "m5", "name": "MAIÔ 05", "image": "maio 5.png"},
    {"id": "m6", "name": "MAIÔ 06", "image": "maio 6.png"},
    {"id": "m7", "name": "MAIÔ 07", "image": "maio 7.png"},
    {"id": "m8", "name": "MAIÔ 08", "image": "maio 8.png"},
    {"id": "m9", "name": "MAIÔ 09", "image": "maio 9.png"},
    {"id": "m10", "name": "MAIÔ 10", "image": "maio 10.png"},
    {"id": "m11", "name": "MAIÔ 11", "image": "maio 11.png"},
    {"id": "m12", "name": "MAIÔ 12", "image": "maio 12.png"},
    {"id": "m13", "name": "MAIÔ 13", "image": "maio 13.png"},
    {"id": "m14", "name": "MAIÔ 14", "image": "maio 14.png"},
    {"id": "m15", "name": "MAIÔ 15", "image": "maio 15.png"},
    {"id": "m16", "name": "MAIÔ 16", "image": "maio 16.png"},
    {"id": "m17", "name": "MAIÔ 17", "image": "maio 17.png"},
    {"id": "m18", "name": "MAIÔ 18", "image": "maio 18.png"},
    {"id": "m19", "name": "MAIÔ 19", "image": "maio 19.png"},
    {"id": "m20", "name": "MAIÔ 20", "image": "maio 20.png"},
    {"id": "m21", "name": "MAIÔ 21", "image": "Maio 21.png"},
    {"id": "m22", "name": "MAIÔ 22", "image": "maio 22.png"},
    {"id": "m23", "name": "MAIÔ 23", "image": "maio 23.png"},
    {"id": "m24", "name": "MAIÔ 24", "image": "maio 24.png"},
    # Hover variants - special subset
    {"id": "m-hover-azul", "name": "MAIÔ AZUL", "image": "hover image swap/hover maio azul1.png", "variant": "hover"},
    {"id": "m-hover-azul-escuro", "name": "MAIÔ AZUL ESCURO", "image": "hover image swap/hover maio azul escuro1.png", "variant": "hover"},
    {"id": "m-hover-branco", "name": "MAIÔ BRANCO", "image": "hover image swap/hover maio branco1.png", "variant": "hover"},
    {"id": "m-hover-rosa", "name": "MAIÔ ROSA", "image": "hover image swap/hover maio rosa1.png", "variant": "hover"},
    {"id": "m-hover-azul-laranja", "name": "MAIÔ AZUL COR LARANJA", "image": "hover image swap/hover maio azul cor laranja).png", "variant": "hover"},
]

SAIDAS = [
    {"id": "s1", "name": "SAÍDA DE BANHO ELEGANTE", "image": "saida 1.png"},
    {"id": "s2", "name": "SAÍDA DE BANHO TROPICAL", "image": "saida 2.png"},
    {"id": "s3", "name": "SAÍDA DE BANHO BOHO", "image": "saida 3.png"},
    {"id": "s4", "name": "SAÍDA DE BANHO MODERNA", "image": "saida 4.png"},
    {"id": "s5", "name": "SAÍDA DE BANHO CLÁSSICA", "image": "saida 5.png"},
    {"id": "s6", "name": "SAÍDA DE BANHO LUXO", "image": "saida 6.png"},
    {"id": "s7", "name": "SAÍDA DE BANHO VERÃO", "image": "saida 7.png"},
    {"id": "s8", "name": "SAÍDA DE BANHO CHIC", "image": "saida 8.png"},
    {"id": "s9", "name": "SAÍDA DE BANHO PREMIUM", "image": "saida 9.png"},
]

# Categoria infantil precisa de análise de tipo
INFANTIL = [
    {"id": "inf1", "name": "BIQUÍNI INFANTIL COLORIDO", "image": "infantil 1.png"},
    {"id": "inf2", "name": "MAIÔ INFANTIL TROPICAL", "image": "infantil 2.png"},
    {"id": "inf3", "name": "BIQUÍNI INFANTIL FLORAL", "image": "infantil 3.png"},
    {"id": "inf4", "name": "MAIÔ INFANTIL UNICÓRNIO", "image": "infantil 4.png"},
    {"id": "inf5", "name": "CONJUNTO INFANTIL SEREIA", "image": "infantil 5.png"},
    {"id": "inf6", "name": "BIQUÍNI INFANTIL FRUTAS", "image": "infantil 6.png"},
    {"id": "inf7", "name": "MAIÔ INFANTIL ARCO-ÍRIS", "image": "infantil 7.png"},
    {"id": "inf8", "name": "SAÍDA INFANTIL BORBOLETA", "image": "infantil 8.png"},
    {"id": "inf9", "name": "BIQUÍNI INFANTIL LISTRADO", "image": "infantil 9.png"},
    {"id": "inf10", "name": "MAIÔ INFANTIL FLAMINGO", "image": "infantil 10.png"},
    {"id": "inf11", "name": "CONJUNTO INFANTIL CORAL", "image": "infantil 11.png"},
    {"id": "inf12", "name": "BIQUÍNI INFANTIL ESTRELAS", "image": "infantil 12.png"},
    {"id": "inf13", "name": "MAIÔ INFANTIL POLKA DOT", "image": "infantil 13.png"},
    {"id": "inf14", "name": "SAÍDA INFANTIL TROPICAL", "image": "infantil 14.png"},
    {"id": "inf15", "name": "BIQUÍNI INFANTIL MERMAID", "image": "infantil 15.png"},
    {"id": "inf16", "name": "MAIÔ INFANTIL SUNSHINE", "image": "infantil 16.png"},
    {"id": "inf17", "name": "CONJUNTO INFANTIL OCEANO", "image": "infantil 17.png"},
    {"id": "inf18", "name": "BIQUÍNI INFANTIL BOHO", "image": "infantil 18.png"},
    {"id": "inf19", "name": "MAIÔ INFANTIL CANDY", "image": "infantil 19.png"},
    {"id": "inf20", "name": "SAÍDA INFANTIL SUMMER", "image": "infantil 20.png"},
    {"id": "inf21", "name": "BIQUÍNI INFANTIL HOLOGRÁFICO", "image": "infantil 21.png"},
    {"id": "inf22", "name": "MAIÔ INFANTIL RAINBOW", "image": "infantil 22.png"},
    {"id": "inf23", "name": "CONJUNTO INFANTIL BEACH", "image": "infantil 23.png"},
    {"id": "inf24", "name": "BIQUÍNI INFANTIL VINTAGE", "image": "infantil 24.png"},
    {"id": "inf25", "name": "MAIÔ INFANTIL PRINCESS", "image": "infantil 25.png"},
    {"id": "inf26", "name": "SAÍDA INFANTIL FLOWER", "image": "infantil 26.png"},
    {"id": "inf27", "name": "BIQUÍNI INFANTIL NEON", "image": "infantil 27.png"},
    {"id": "inf28", "name": "MAIÔ INFANTIL BUTTERFLY", "image": "infantil 28.png"},
    {"id": "inf29", "name": "CONJUNTO INFANTIL HAWAII", "image": "infantil 29.png"},
    {"id": "inf30", "name": "BIQUÍNI INFANTIL GLITTER", "image": "infantil 30.png"},
    {"id": "inf31", "name": "MAIÔ INFANTIL MAGIC", "image": "infantil 31.png"},
    {"id": "inf32", "name": "SAÍDA INFANTIL SUNSET", "image": "infantil 32.png"},
    {"id": "inf33", "name": "CONJUNTO INFANTIL PARADISE", "image": "infantil 33.png"},
]


def categorize_infantil(name: str) -> str:
    """Determina o prefixo específico para produto infantil."""
    name_upper = name.upper()
    
    if "BIQUÍNI" in name_upper or "BIKINI" in name_upper:
        return "INF-BIQ"
    elif "MAIÔ" in name_upper or "MAIO" in name_upper:
        return "INF-MAI"
    elif any(keyword in name_upper for keyword in ["CONJUNTO", "SAÍDA", "BLUSA", "UV", "ROUPA"]):
        return "INF-UV"
    else:
        # Default para produtos infantis não classificados
        return "INF-UV"


def generate_sku(prefix: str, number: int) -> str:
    """Gera SKU formatado: PREFIXO-NÚMERO (com 3 dígitos)."""
    return f"{prefix}-{number:03d}"


def process_products() -> Dict[str, List[Dict]]:
    """Processa todos os produtos e gera SKUs."""
    results = {
        "biquinis": [],
        "maios": [],
        "saidas": [],
        "infantil": {
            "biquinis": [],
            "maios": [],
            "outros": []
        },
        "summary": {}
    }
    
    # Contadores por prefixo
    counters = {
        "BIQ": 1,
        "MAI": 1,
        "SDB": 1,
        "INF-BIQ": 1,
        "INF-MAI": 1,
        "INF-UV": 1,
    }
    
    # Processar Biquínis Adulto
    for product in BIKINIS:
        sku = generate_sku("BIQ", counters["BIQ"])
        results["biquinis"].append({
            "sku": sku,
            "old_id": product["id"],
            "name": product["name"],
            "image": product["image"],
            "category": "Biquíni Adulto"
        })
        counters["BIQ"] += 1
    
    # Processar Maiôs Adulto (incluindo variantes hover)
    for product in MAIOS:
        sku = generate_sku("MAI", counters["MAI"])
        variant_note = " (Hover Variant)" if product.get("variant") == "hover" else ""
        results["maios"].append({
            "sku": sku,
            "old_id": product["id"],
            "name": product["name"],
            "image": product["image"],
            "category": f"Maiô Adulto{variant_note}"
        })
        counters["MAI"] += 1
    
    # Processar Saídas de Banho
    for product in SAIDAS:
        sku = generate_sku("SDB", counters["SDB"])
        results["saidas"].append({
            "sku": sku,
            "old_id": product["id"],
            "name": product["name"],
            "image": product["image"],
            "category": "Saída de Banho"
        })
        counters["SDB"] += 1
    
    # Processar Infantil (requer categorização)
    for product in INFANTIL:
        prefix = categorize_infantil(product["name"])
        sku = generate_sku(prefix, counters[prefix])
        
        product_data = {
            "sku": sku,
            "old_id": product["id"],
            "name": product["name"],
            "image": product["image"],
            "category": prefix.replace("-", " ")
        }
        
        # Organizar por subcategoria
        if prefix == "INF-BIQ":
            results["infantil"]["biquinis"].append(product_data)
        elif prefix == "INF-MAI":
            results["infantil"]["maios"].append(product_data)
        else:
            results["infantil"]["outros"].append(product_data)
        
        counters[prefix] += 1
    
    # Sumário
    results["summary"] = {
        "total_products": sum(counters[k] - 1 for k in counters),
        "by_prefix": {k: v - 1 for k, v in counters.items()},
        "breakdown": {
            "biquinis_adulto": len(results["biquinis"]),
            "maios_adulto": len(results["maios"]),
            "saidas_banho": len(results["saidas"]),
            "infantil_biquinis": len(results["infantil"]["biquinis"]),
            "infantil_maios": len(results["infantil"]["maios"]),
            "infantil_outros": len(results["infantil"]["outros"]),
        }
    }
    
    return results


def save_json(data: Dict, filename: str):
    """Salva dados em JSON formatado."""
    with open(filename, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"✅ JSON salvo: {filename}")


def save_csv(data: Dict, filename: str):
    """Salva todos os produtos em CSV flat."""
    all_products = []
    
    # Flatten structure
    all_products.extend(data["biquinis"])
    all_products.extend(data["maios"])
    all_products.extend(data["saidas"])
    all_products.extend(data["infantil"]["biquinis"])
    all_products.extend(data["infantil"]["maios"])
    all_products.extend(data["infantil"]["outros"])
    
    if not all_products:
        print("⚠️  Nenhum produto para salvar no CSV")
        return
    
    with open(filename, 'w', encoding='utf-8', newline='') as f:
        fieldnames = ["sku", "old_id", "name", "image", "category"]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(all_products)
    
    print(f"✅ CSV salvo: {filename}")


def print_readable_report(data: Dict):
    """Imprime relatório formatado no console."""
    print("\n" + "="*80)
    print("🏖️  SISTEMA DE SKU - CORAIS MARITIMUS")
    print("="*80)
    
    print("\n📊 RESUMO GERAL:")
    print(f"   Total de Produtos: {data['summary']['total_products']}")
    print(f"   Biquínis Adulto (BIQ): {data['summary']['breakdown']['biquinis_adulto']}")
    print(f"   Maiôs Adulto (MAI): {data['summary']['breakdown']['maios_adulto']}")
    print(f"   Saídas de Banho (SDB): {data['summary']['breakdown']['saidas_banho']}")
    print(f"   Biquínis Infantil (INF-BIQ): {data['summary']['breakdown']['infantil_biquinis']}")
    print(f"   Maiôs Infantil (INF-MAI): {data['summary']['breakdown']['infantil_maios']}")
    print(f"   Outros Infantil (INF-UV): {data['summary']['breakdown']['infantil_outros']}")
    
    print("\n" + "="*80)
    print("📋 LISTAGEM COMPLETA DE SKUs")
    print("="*80)
    
    # Biquínis
    print("\n🩱 BIQUÍNIS ADULTO (BIQ):")
    for p in data["biquinis"][:5]:  # Primeiros 5
        print(f"   {p['sku']} → {p['name']} ({p['old_id']})")
    if len(data["biquinis"]) > 5:
        print(f"   ... e mais {len(data['biquinis']) - 5} produtos")
    
    # Maiôs
    print("\n🏊 MAIÔS ADULTO (MAI):")
    for p in data["maios"][:5]:
        hover = " [HOVER]" if "Hover" in p['category'] else ""
        print(f"   {p['sku']} → {p['name']} ({p['old_id']}){hover}")
    if len(data["maios"]) > 5:
        print(f"   ... e mais {len(data['maios']) - 5} produtos")
    
    # Saídas
    print("\n👗 SAÍDAS DE BANHO (SDB):")
    for p in data["saidas"]:
        print(f"   {p['sku']} → {p['name']} ({p['old_id']})")
    
    # Infantil
    print("\n👶 PRODUTOS INFANTIL:")
    print(f"   Biquínis (INF-BIQ): {len(data['infantil']['biquinis'])} produtos")
    for p in data["infantil"]["biquinis"][:3]:
        print(f"      {p['sku']} → {p['name']} ({p['old_id']})")
    
    print(f"   Maiôs (INF-MAI): {len(data['infantil']['maios'])} produtos")
    for p in data["infantil"]["maios"][:3]:
        print(f"      {p['sku']} → {p['name']} ({p['old_id']})")
    
    print(f"   Outros/Conjuntos (INF-UV): {len(data['infantil']['outros'])} produtos")
    for p in data["infantil"]["outros"][:3]:
        print(f"      {p['sku']} → {p['name']} ({p['old_id']})")
    
    print("\n" + "="*80)
    print("✨ Processamento concluído!")
    print("="*80 + "\n")


def main():
    """Função principal."""
    print("🚀 Iniciando geração de SKUs...")
    
    # Processar produtos
    results = process_products()
    
    # Salvar arquivos
    save_json(results, "products_sku_mapping.json")
    save_csv(results, "products_sku_mapping.csv")
    
    # Imprimir relatório
    print_readable_report(results)
    
    print("📁 Arquivos gerados:")
    print("   - products_sku_mapping.json (estrutura completa)")
    print("   - products_sku_mapping.csv (tabela flat)")
    print("\n💡 Use estes arquivos para integrar os SKUs no site!")


if __name__ == "__main__":
    main()
