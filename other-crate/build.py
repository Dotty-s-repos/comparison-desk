from pathlib import Path
p=Path(__file__).parent
html=(p/"template.html").read_text()
for marker,name in (("/* MODEL */","model.js"),("/* UI */","ui.js")):
    assert html.count(marker)==1
    html=html.replace(marker,(p/name).read_text())
(p/"desk.html").write_text(html)
