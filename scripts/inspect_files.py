"""Compact inspection - show full content for smaller files, structured summary for larger."""
import openpyxl
import os

UPLOAD_DIR = "/home/z/my-project/upload"

files = [
    "-Fund - distressed_assets_international Claude 19 April 2026_1.xlsx",
    "-Fund - distressed_assets_international Claude 19 April 2026_2.xlsx",
    "-Fund - distressed_assets_international Claude 19 April 2026_3.xlsx",
    "-Fund - distressed_assets_international Claude 19 April 2026_4.xlsx",
    "-Fund - distressed_assets_international Claude 20 April 2026 мои мысли.xlsx",
    "Fund - distressed_assets_international Claude 20 April 2026.xlsx",
]

for fname in files:
    path = os.path.join(UPLOAD_DIR, fname)
    print("=" * 100)
    print(f"FILE: {fname}")
    print("=" * 100)
    try:
        wb = openpyxl.load_workbook(path, data_only=True)
        for sheet_name in wb.sheetnames:
            ws = wb[sheet_name]
            print(f"\n### SHEET: '{sheet_name}' | rows={ws.max_row} | cols={ws.max_column}")
            # Print all rows (up to 100), all cols (up to 20)
            for row_idx, row in enumerate(ws.iter_rows(values_only=True, max_row=min(ws.max_row, 100)), 1):
                if any(c is not None and str(c).strip() != "" for c in row):
                    printable = []
                    for c in row[:20]:
                        if c is None:
                            printable.append("·")
                        else:
                            s = str(c).replace("\n", " ").strip()
                            if len(s) > 50:
                                s = s[:47] + "..."
                            printable.append(s)
                    print(f"  R{row_idx:3d} | " + " | ".join(printable))
    except Exception as e:
        print(f"ERROR: {e}")
    print()
