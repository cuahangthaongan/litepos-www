# Deploy www.litepos.io.vn (v2.2)

## Build & preview (port 4174 to avoid old SW cache)
```powershell
Set-Location D:\QLBHWeb\litepos-www
npm install
npm run preview
```
Open http://localhost:4174

## Git → Cloudflare Pages
```powershell
git init
git add -A
git commit -m "init litepos-www v2.2"
git remote add origin https://github.com/<account>/litepos-www.git
git branch -M main
git push -u origin main
```
Then connect repo in Cloudflare Pages (Build `npm run build`, Output `dist`), add `www.litepos.io.vn`.
