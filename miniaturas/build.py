import base64, pathlib, sys
here = pathlib.Path(__file__).parent
src = (here/'src/generador.html').read_text()
for k in ('A800','A600'):
    src = src.replace(f'__{k}__', base64.b64encode((here/f'fonts/{k}.woff2').read_bytes()).decode())
(here/'generador.html').write_text(src)
print('ok', len(src))
