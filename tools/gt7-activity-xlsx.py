# Gera o Excel de atividade mensal GT7 a partir de "Atividade GT7/dados/AAAA-MM.json"
# (recolhido com tools/gt7-activity.js). Uso: python gt7-activity-xlsx.py AAAA-MM
import json, sys, calendar, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.formatting.rule import ColorScaleRule
from openpyxl.utils import get_column_letter

BASE = r"C:\Users\pedro\Desktop\SITE_RTP\Atividade GT7"
MESES = ["", "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho",
         "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"]
ATIVO, POUCO = 10, 3          # dias com atividade: >=10 ativo · 3-9 pouco ativo · <=2 inativo

ym = sys.argv[1]
y, m = map(int, ym.split("-"))
nd = calendar.monthrange(y, m)[1]
D = json.load(open(os.path.join(BASE, "dados", ym + ".json"), encoding="utf-8"))
up = D.get("upTo") or nd                 # mês em curso: limites proporcionais aos dias já passados
if up < nd:
    ATIVO = max(1, round(ATIVO * up / nd)); POUCO = max(1, min(ATIVO - 1, round(POUCO * up / nd)))
rows = []
for psn, name, total, avg, mar, days in D["pilots"]:
    days = (days + [0] * nd)[:nd]
    act = sum(1 for v in days if v > 0)
    st = "Ativo" if act >= ATIVO else "Pouco ativo" if act >= POUCO else "Inativo"
    rows.append(dict(psn=psn, name=name, total=total, avg=avg, mar=mar, days=days, act=act, st=st))
rows.sort(key=lambda r: -r["total"])

OR, DK, GR = "FF6B00", "1A1A1A", "2B2B2B"
hfont = Font(bold=True, color="FFFFFF")
hfill = PatternFill("solid", fgColor=OR)
thin = Side(style="thin", color="DDDDDD")
box = Border(left=thin, right=thin, top=thin, bottom=thin)
stfill = {"Ativo": "C6EFCE", "Pouco ativo": "FFEB9C", "Inativo": "FFC7CE"}

wb = Workbook()
ws = wb.active
ws.title = "Resumo"
ws["A1"] = f"RTP · Atividade GT7 — {MESES[m]} {y}" + (f" (mês em curso, até dia {up})" if up < nd else "")
ws["A1"].font = Font(bold=True, size=16, color=OR)
ws["A2"] = (f"Fonte: Exercício Diário do perfil gran-turismo.com · recolhido em {D['collected']} · "
            f"Ativo ≥ {ATIVO} dias · Pouco ativo {POUCO}–{ATIVO-1} dias · Inativo ≤ {POUCO-1} dias")
ws["A2"].font = Font(italic=True, size=9, color="777777")
hdr = ["#", "Piloto", "ID PSN", "Total (km)", "Média (km/dia)", "Dias com atividade", "Maratonas", "Estado"]
for c, h in enumerate(hdr, 1):
    x = ws.cell(row=4, column=c, value=h); x.font = hfont; x.fill = hfill
    x.alignment = Alignment(horizontal="center", vertical="center"); x.border = box
for i, r in enumerate(rows, 1):
    vals = [i, r["name"], r["psn"], r["total"], r["avg"], f'{r["act"]}/{up}', r["mar"], r["st"]]
    for c, v in enumerate(vals, 1):
        x = ws.cell(row=4 + i, column=c, value=v); x.border = box
        x.alignment = Alignment(horizontal="left" if c in (2, 3) else "center")
    ws.cell(row=4 + i, column=4).number_format = "#,##0.00"
    ws.cell(row=4 + i, column=5).number_format = "#,##0.00"
    ws.cell(row=4 + i, column=8).fill = PatternFill("solid", fgColor=stfill[r["st"]])
last = 4 + len(rows)
tr = last + 2
ws.cell(row=tr, column=2, value="Total equipa").font = Font(bold=True)
ws.cell(row=tr, column=4, value=f"=SUM(D5:D{last})").number_format = "#,##0.00"
ws.cell(row=tr, column=4).font = Font(bold=True)
ws.cell(row=tr + 1, column=2, value="Média por piloto").font = Font(bold=True)
ws.cell(row=tr + 1, column=4, value=f"=AVERAGE(D5:D{last})").number_format = "#,##0.00"
for k, s in enumerate(["Ativo", "Pouco ativo", "Inativo"]):
    ws.cell(row=tr + 3 + k, column=2, value=s).fill = PatternFill("solid", fgColor=stfill[s])
    ws.cell(row=tr + 3 + k, column=3, value=f'=COUNTIF(H5:H{last},"{s}")')
ws.conditional_formatting.add(f"D5:D{last}", ColorScaleRule(start_type="min", start_color="FFFFFF", end_type="max", end_color="FFB27A"))
for col, w in zip("ABCDEFGH", [5, 20, 18, 13, 15, 18, 11, 13]):
    ws.column_dimensions[col].width = w
ws.freeze_panes = "A5"

wd = wb.create_sheet("Por dia (km)")
wd["A1"] = f"Km por dia — {MESES[m]} {y}"
wd["A1"].font = Font(bold=True, size=14, color=OR)
heads = ["Piloto"] + [str(d) for d in range(1, nd + 1)] + ["Total"]
for c, h in enumerate(heads, 1):
    x = wd.cell(row=3, column=c, value=h); x.font = hfont; x.fill = hfill
    x.alignment = Alignment(horizontal="center")
for i, r in enumerate(rows, 4):
    wd.cell(row=i, column=1, value=r["name"])
    for d, v in enumerate(r["days"], 2):
        x = wd.cell(row=i, column=d, value=v if v else None)
        x.alignment = Alignment(horizontal="center"); x.number_format = "0"
    wd.cell(row=i, column=nd + 2, value=f"=SUM(B{i}:{get_column_letter(nd+1)}{i})").number_format = "#,##0"
end = 3 + len(rows)
wd.conditional_formatting.add(f"B4:{get_column_letter(nd+1)}{end}",
    ColorScaleRule(start_type="num", start_value=0, start_color="FFFFFF",
                   mid_type="num", mid_value=300, mid_color="FFD1A8",
                   end_type="max", end_color="FF6B00"))
wd.column_dimensions["A"].width = 20
for c in range(2, nd + 2):
    wd.column_dimensions[get_column_letter(c)].width = 5.5
wd.column_dimensions[get_column_letter(nd + 2)].width = 9
wd.freeze_panes = "B4"

out = os.path.join(BASE, f"Atividade_GT7_{y}-{m:02d}_{MESES[m]}.xlsx")
wb.save(out)
print(out)
for r in rows:
    print(f'{r["name"]:18} {r["total"]:>9.2f} km  {r["act"]:>2}/{up} dias  {r["mar"]:>2} mar  {r["st"]}')
