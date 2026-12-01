import json, pathlib, urllib.request, urllib.parse, sys
root=pathlib.Path(".")
items=json.loads((root/"assets/characters/manifest.json").read_text(encoding="utf-8"))
out=root/"assets/characters"
out.mkdir(parents=True,exist_ok=True)
ok=[]; failed=[]
for item in items:
    path=out/item["file"]
    host=urllib.parse.urlparse(item["url"]).netloc.lower()
    referer="https://www.bilibili.com/" if ("hdslb.com" in host or "bstarstatic.com" in host) else ("https://moegirl.uk/" if "moegirl.uk" in host else "https://www.google.com/")
    req=urllib.request.Request(item["url"],headers={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36","Referer":referer,"Accept":"image/avif,image/webp,image/apng,image/*,*/*;q=0.8"})
    try:
        with urllib.request.urlopen(req,timeout=35) as response:
            data=response.read()
            ctype=response.headers.get("Content-Type","").lower()
        if len(data)<5000: raise ValueError("response too small")
        if data[:3]!=b"\xff\xd8\xff" and not data.startswith(b"\x89PNG\r\n\x1a\n") and not (len(data)>12 and data[8:12]==b"WEBP") and not (len(data)>12 and data[4:12] in (b"ftypavif",b"ftypavis")):
            raise ValueError("response is not a JPEG/PNG/WebP image ("+ctype+")")
        path.write_bytes(data); ok.append(item["file"])
        print("OK",item["file"],len(data))
    except Exception as exc:
        failed.append((item["file"],str(exc))); print("FAILED",item["file"],exc)
lines=["# Character image credits","","Editorial reference images for the Three-Body Problem fan archive. Images remain the property of their respective rights holders; credits below identify the source, not a transfer of rights.",""]
for item in items:
    status="Downloaded" if (out/item["file"]).exists() else "Not downloaded (source blocked/unavailable)"
    lines.append(f'- **{item["character"]}** — {item["adaptation"]}: {item["credit"]}; [original image]({item["url"]}). Status: {status}.')
(out/"SOURCES.md").write_text("\n".join(lines)+"\n",encoding="utf-8")
if failed: print("Some image hosts blocked automated downloads; initials fallback remains enabled.")
