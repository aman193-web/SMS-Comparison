"""Reproducibly merge the supplied prototypes, leaving both inputs untouched."""
from pathlib import Path
import base64, gzip, hashlib, json, re, shutil

ROOT = Path(__file__).resolve().parent.parent
OLD = ROOT / 'school_management_software-main'
OUT = ROOT / 'merged'
SRC = ROOT / 'merge-src'
OUT.mkdir(exist_ok=True)
shutil.copytree(OLD, OUT, dirs_exist_ok=True)
(OUT / 'icons/wrench.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3z"/><path d="m14 6 4-4 1 5 3 1-3 3"/></svg>')
for p in SRC.iterdir():
    if p.suffix in ('.js', '.css', '.html'):
        shutil.copy2(p, OUT / p.name)
metadata = json.loads((SRC / 'metadata.json').read_text())
admin_source = (OLD / 'Admin Setup.dc.html').read_text()
screen_expr = re.search(r'const SCR=(.*?);', admin_source)[1]
metadata['adminScreens'] = list(dict.fromkeys(re.findall(r"'([^']+)'", screen_expr) + [r[0] for rows in metadata['admin'].values() for r in rows]))
(OUT / 'merge-data.js').write_text('window.DS_MERGE_DATA = ' + json.dumps(metadata, ensure_ascii=False) + ';\n')

# Reuse the actual React and font files already shipped in the current export.
bundle = (OLD / 'Dasmesh Teacher Portal.html').read_text()
manifest = json.loads(re.search(r'<script type="__bundler/manifest">(.*?)</script>', bundle, re.S)[1])
template = json.loads(re.search(r'<script type="__bundler/template">(.*?)</script>', bundle, re.S)[1])
(OUT / 'vendor').mkdir(exist_ok=True)
font_ids = []
for key, resource in manifest.items():
    data = base64.b64decode(resource['data'])
    if resource.get('compressed'):
        data = gzip.decompress(data)
    if resource['mime'].startswith('font/'):
        (OUT / 'vendor' / (key + '.woff2')).write_bytes(data)
        font_ids.append(key)
    elif b'react.production.min.js' in data[:150]:
        (OUT / 'vendor/react.js').write_bytes(data)
    elif b'react-dom.production.min.js' in data[:150]:
        (OUT / 'vendor/react-dom.js').write_bytes(data)
fonts = '\n'.join(re.findall(r'@font-face\s*\{[^}]+\}', template))
for key in font_ids:
    fonts = fonts.replace(key, key + '.woff2')
(OUT / 'vendor/fonts.css').write_text(fonts)
assert '@font-face' in fonts, 'Original fonts must be retained'

runtime = (OLD / 'support.js').read_text()
runtime = runtime.replace('const dc = doc.querySelector("x-dc");', 'const dc = doc.querySelector("x-dc") || doc.querySelector("template[data-ds-template]")?.content.querySelector("x-dc");')
runtime = runtime.replace('dc.replaceWith(hostEl);', '(doc.querySelector("template[data-ds-template]") || dc).replaceWith(hostEl);')
(OUT / 'support.js').write_text(runtime)

def localize(text):
    text = re.sub(r'<script src="\./_runtime/open-from-disk.js"[^>]*></script>', '', text)
    text = re.sub(r'<link[^>]+(?:fonts.googleapis.com|fonts.gstatic.com)[^>]*>', '', text)
    text = text.replace('<script src="./support.js"></script>', '<link rel="stylesheet" href="vendor/fonts.css"><script src="vendor/react.js"></script><script src="vendor/react-dom.js"></script><script src="./support.js"></script>')
    text = text.replace('https://unpkg.com/lucide-static@0.460.0/icons/', 'icons/')
    text = text.replace('<x-dc>', '<template data-ds-template><x-dc>', 1).replace('</x-dc>', '</x-dc></template>', 1)
    return text

app = (OLD / 'Teacher Portal v2.dc.html').read_text()
app = app.replace('<title>Dasmesh · Teacher Portal v2</title>', '<title>Dasmesh School · Unified Portal</title>')
app = app.replace('</head>', '<script src="merge-data.js"></script><script src="merged-shell.js"></script><link rel="stylesheet" href="merged-shell.css"></head>', 1)
app = app.replace("const SCREENS=['curriculum'", "const SCREENS=['client','admin','foundation','curriculum'", 1)
app = app.replace("role:'Class Teacher'", "role:'Administrator'", 1)
app = app.replace("sessionStorage.getItem('dsTP-auth')==='1'", "sessionStorage.getItem('dsTP-auth')!=='0'", 1)
# Isolate prototype navigation memory from the unchanged source pages.
app = app.replace('dsTP-nav', 'dsMerged-nav')
app = app.replace("sessionStorage.removeItem('dsTP-auth')", "sessionStorage.setItem('dsTP-auth','0')")
app = app.replace('>Teacher portal</div>', '>School portal</div>', 1)
insert = '''
<div class="merged-workspace" style="display:{{ mergeVisible }}">
  <iframe id="workflow-frame" ref="{{ mergeFrameRef }}" title="School workflows" src="workflows.html" onLoad="{{ mergeFrameReady }}" style="width:100%;height:{{ mergeFrameHeight }};border:0;display:block" allow="clipboard-write"></iframe>
</div>
<div class="merged-workspace" style="display:{{ adminVisible }}">
  <div class="merged-tools-heading"><button type="button" class="ui-btn ui-btn--outline ui-btn--sm" onClick="{{ backToDepartment }}">← Back to department</button><span>{{ adminLabel }}</span></div>
  <iframe id="administration-frame" ref="{{ adminFrameRef }}" title="School administration tools" src="administration.html" onLoad="{{ adminFrameReady }}" style="width:100%;height:{{ adminFrameHeight }};border:0;display:block"></iframe>
</div>
<div class="merged-workspace" style="display:{{ foundationVisible }}">
  <div class="merged-tools-heading"><button type="button" class="ui-btn ui-btn--outline ui-btn--sm" onClick="{{ backToDepartment }}">← Back to department</button><span>{{ adminLabel }}</span></div>
  <iframe id="foundation-frame" ref="{{ foundationFrameRef }}" title="Organisation and configuration" src="foundation.html" onLoad="{{ foundationFrameReady }}" style="width:100%;height:{{ foundationFrameHeight }};border:0;display:block"></iframe>
</div>
'''
needle = '<sc-if value="{{ noPerm }}"'
app = app.replace(needle, insert + needle, 1)
pos = app.rfind('</script>')
app = app[:pos] + '\nwindow.DSMerge.install(Component, {SCREENS, PERMS});\n' + app[pos:]
(OUT / 'index.html').write_text(localize(app))

admin = (OLD / 'Admin Setup.dc.html').read_text()
admin = admin.replace('</head>', '<script src="admin-bridge.js"></script><link rel="stylesheet" href="admin-embed.css"></head>', 1)
pos = admin.rfind('</script>')
admin = admin[:pos] + '\nwindow.DSAdminBridge.install(Component, SCR);\n' + admin[pos:]
(OUT / 'administration.html').write_text(localize(admin))
foundation=(OLD / 'Admin Portal.dc.html').read_text()
foundation=foundation.replace('</head>', '<script src="admin-bridge.js"></script><link rel="stylesheet" href="admin-embed.css"></head>',1)
pos=foundation.rfind('</script>')
foundation=foundation[:pos]+'\nwindow.DSAdminBridge.install(Component, Object.keys(GROUP), "route", "foundation");\n'+foundation[pos:]
(OUT / 'foundation.html').write_text(localize(foundation))

# Keep the client's behaviours, data, wording and workbook; replace its chrome/theme.
client = (ROOT / 'reference/client-proposed-ux.html').read_text()
# The outer portal owns browser history; embedded navigation must not add a
# second history entry for the same destination.
client = re.sub(r'\blocation\.hash\s*=(?!=)\s*([^;\n}]+)', r'window.dsGoRoute(\1)', client)
client = client.replace('</head>', '<script>window.dsGoRoute=value=>location.replace("#"+String(value).replace(/^#/,""));</script></head>', 1)
client = re.sub(r'<link[^>]+fonts.googleapis.com[^>]*>', '', client)
client = client.replace('</head>', '<link rel="stylesheet" href="vendor/fonts.css"><link rel="stylesheet" href="workflow-theme.css"><script src="merge-data.js"></script></head>', 1)
client = client.replace('</body>', '<script src="workflow-bridge.js"></script></body>')
client = client.replace('<link rel="stylesheet" href="workflow-theme.css">', '')
client = client.replace('<script src="workflow-bridge.js">', '<link rel="stylesheet" href="workflow-theme.css"><script src="workflow-bridge.js">')
(OUT / 'workflows.html').write_text(client)

# Localize the other preserved pages too, without changing their contents or behaviour.
for name,target,route in [('Configuration','configuration.html',"this.props.route||'settings'"),('Import Centre','workflows.html',"'bulk-upload'"),('Circulars','workflows.html',"'broadcast'")]:
    wrapper='''<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script src="./support.js"></script></head><body><x-dc><iframe title="'''+name+'''" src="{{ source }}" style="width:100%;height:1100px;border:0;display:block"></iframe></x-dc><script type="text/x-dc" data-dc-script>class Component extends DCLogic {renderVals(){return {source:"'''+target+'''#"+('''+route+''')};}}</script></body></html>'''
    (OUT / (name+'.dc.html')).write_text(wrapper)
for p in OUT.glob('*.dc.html'):
    p.write_text(localize(p.read_text()))
for p in (OUT / 'parent').rglob('*'):
    if p.suffix in ('.html', '.js', '.css'):
        p.write_text(p.read_text().replace('/parent/', '../' if p.suffix == '.css' else './'))
for p in (OUT / '_ds').glob('*/tokens/fonts.css'):
    p.write_text(re.sub(r'@import[^;]+;', '', p.read_text()))
# Content hashes make previews deterministic even when source timestamps are preserved.
for p in [OUT / 'index.html', OUT / 'administration.html', OUT / 'foundation.html', OUT / 'workflows.html']:
    text = p.read_text()
    for asset in list(SRC.glob('*.js')) + list(SRC.glob('*.css')) + [OUT / 'merge-data.js']:
        digest = hashlib.sha256((OUT / asset.name).read_bytes()).hexdigest()[:10]
        text = text.replace('"' + asset.name + '"', '"' + asset.name + '?v=' + digest + '"')
    p.write_text(text)
(ROOT / 'index.html').write_text('<!doctype html><html lang="en"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=merged/index.html"><title>Dasmesh School</title><a href="merged/index.html">Open the merged school portal</a></html>')
(OUT / 'vercel.json').write_text(json.dumps({'framework':None,'buildCommand':'','installCommand':'','outputDirectory':'.','rewrites':[{'source':'/','destination':'/index.html'}]},indent=2))
print('Built merged/index.html; both original inputs are unchanged.')
