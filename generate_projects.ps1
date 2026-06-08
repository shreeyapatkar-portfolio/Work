$brands = @("AGCO", "Alkem", "Continental Carbon", "Mankind Specialities", "Neeta Travels", "Novo Nordisk", "Roche", "Siddhivinayak Food Corner", "Sogolytics", "Tefal", "The Fern Lonavala", "Website Design")
$result = @()

foreach ($brand in $brands) {
    $path = "c:\Users\OMEN\Downloads\Sr.Graphic Design data\$brand"
    if (Test-Path $path) {
        $files = Get-ChildItem -Path $path -File
        $mediaArray = @()
        foreach ($file in $files) {
            $ext = $file.Extension.ToLower()
            $type = "image"
            if ($ext -eq ".mp4" -or $ext -eq ".mov") {
                $type = "video"
            } elseif ($ext -eq ".pdf") {
                $type = "pdf"
            }
            $relativePath = "$brand/$($file.Name)"
            
            $mediaObj = @{
                path = $relativePath
                name = $file.Name
                type = $type
            }
            $mediaArray += $mediaObj
        }
        
        $brandObj = @{
            title = $brand
            media = $mediaArray
        }
        $result += $brandObj
    }
}

$result | ConvertTo-Json -Depth 5 | Out-File -FilePath "c:\Users\OMEN\Downloads\Sr.Graphic Design data\projects.json" -Encoding utf8
