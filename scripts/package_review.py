from pathlib import Path
import zipfile

root=Path(__file__).resolve().parent.parent
target=root/'deliverables/Dasmesh-Merged-Design-Review.zip'
files=[root/p for p in ['README.md','START.command','start_preview.py']]
files += [p for p in (root/'merged').rglob('*') if p.is_file() and '.claude' not in p.parts and p.name!='.thumbnail']
files += [p for p in (root/'deliverables').iterdir() if p.is_file() and p.suffix!='.zip']
files += list((root/'reference').glob('*.json'))
files += [root/'reference/merged-mobile-sop.png']
with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
    for p in sorted(set(files)):
        z.write(p,Path('Dasmesh-Merged-Review')/p.relative_to(root))
with zipfile.ZipFile(target) as z:
    assert z.testzip() is None
    assert 'Dasmesh-Merged-Review/merged/index.html' in z.namelist()
print(f'{target.name}: {target.stat().st_size/1024/1024:.1f} MB; {len(files)} files; archive verified.')
