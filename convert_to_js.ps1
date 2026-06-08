$content = Get-Content -Raw -Path "c:\Users\OMEN\Downloads\Sr.Graphic Design data\projects.json"
$jsContent = "const projectsData = " + $content + ";"
Set-Content -Path "c:\Users\OMEN\Downloads\Sr.Graphic Design data\projects.js" -Value $jsContent -Encoding UTF8
