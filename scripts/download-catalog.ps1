# Re-download catalog JPEGs into assets/catalog (PowerShell, TLS 1.2)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$dir = Join-Path $root "assets\catalog"
New-Item -ItemType Directory -Force -Path $dir | Out-Null
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$pairs = @(
  @{ n = "01.jpg"; u = "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&w=1200&q=85" },
  @{ n = "02.jpg"; u = "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&w=1200&q=85" },
  @{ n = "03.jpg"; u = "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&w=1200&q=85" },
  @{ n = "04.jpg"; u = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&w=1200&q=85" },
  @{ n = "05.jpg"; u = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&w=1200&q=85" },
  @{ n = "06.jpg"; u = "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&w=1200&q=85" },
  @{ n = "07.jpg"; u = "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&w=1200&q=85" },
  @{ n = "08.jpg"; u = "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&w=1200&q=85" },
  @{ n = "09.jpg"; u = "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&w=1200&q=85" },
  @{ n = "10.jpg"; u = "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&w=1200&q=85" },
  @{ n = "11.jpg"; u = "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&w=1200&q=85" },
  @{ n = "12.jpg"; u = "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&w=1200&q=85" },
  @{ n = "13.jpg"; u = "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&w=1200&q=85" },
  @{ n = "14.jpg"; u = "https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&w=1200&q=85" },
  @{ n = "15.jpg"; u = "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&w=1200&q=85" },
  @{ n = "16.jpg"; u = "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&w=1200&q=85" },
  @{ n = "hero.jpg"; u = "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&w=1920&q=85" },
  @{ n = "story.jpg"; u = "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&w=1400&q=85" },
  @{ n = "col2.jpg"; u = "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&w=1200&q=85" },
  @{ n = "col3.jpg"; u = "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&w=1200&q=85" }
)

foreach ($p in $pairs) {
  $out = Join-Path $dir $p.n
  try {
    Invoke-WebRequest -Uri $p.u -OutFile $out -UseBasicParsing
    Write-Host "OK" $p.n
  }
  catch {
    Write-Warning "FAIL $($p.n): $($_.Exception.Message)"
  }
}

Write-Host "Done. Files in $dir"
