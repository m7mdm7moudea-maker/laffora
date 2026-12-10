# يرفع موقع لافورا على GitHub ويفعّل GitHub Pages ويرفع الحزمة الكاملة كـ Release
# التشغيل: افتح PowerShell جوه الفولدر ده واكتب:  .\push-to-github.ps1
# محتاج: git و GitHub CLI (gh) ومتسجل دخول بـ  gh auth login

param(
  [string]$Repo = "laffora",          # اسم الريبو
  [string]$Zip  = "..\laffora-complete.zip"   # مكان الحزمة الكاملة
)
$ErrorActionPreference = "Stop"

# 1) إنشاء الريبو ورفع الكود (لو الريبو موجود قبل كده بيرفع عليه بس)
$owner = gh api user --jq .login
if (-not (git remote 2>$null | Select-String origin)) {
  gh repo create "$owner/$Repo" --public --source . --remote origin --push
} else {
  git push -u origin main
}

# 2) تفعيل GitHub Pages من main / root
gh api -X POST "repos/$owner/$Repo/pages" -f "source[branch]=main" -f "source[path]=/" 2>$null
Write-Host "Pages: https://$owner.github.io/$Repo/"

# 3) رفع الحزمة الكاملة كـ Release (أكبر من حد الـ 100MB جوه الريبو)
if (Test-Path $Zip) {
  gh release create brand-v1 $Zip --repo "$owner/$Repo" --title "Laffora brand package v1" --notes "الهوية الكاملة من Codex: لوجوهات، صور، أيقونات، دليل الهوية."
} else {
  Write-Host "مش لاقي $Zip — ارفعه بعدين بـ: gh release create brand-v1 <path-to-zip>"
}
