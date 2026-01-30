# Create Admin Account Script
Write-Host "Creating admin account..." -ForegroundColor Cyan

$body = @{
    name = "Admin User"
    rollNumber = "ADMIN001"
    email = "admin@frasystem.com"
    password = "admin123"
    role = "admin"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" `
        -Method POST `
        -ContentType "application/json" `
        -Body $body
    
    Write-Host "`n✅ SUCCESS! Admin account created!" -ForegroundColor Green
    Write-Host "`nLogin Credentials:" -ForegroundColor Yellow
    Write-Host "Email: admin@frasystem.com" -ForegroundColor White
    Write-Host "Password: admin123" -ForegroundColor White
    Write-Host "`nAdmin Panel: http://localhost:3001" -ForegroundColor Cyan
}
catch {
    $statusCode = $_.Exception.Response.StatusCode.value__
    $errorBody = $_.ErrorDetails.Message
    
    if ($errorBody -match "duplicate") {
        Write-Host "`n⚠️  Admin account already exists!" -ForegroundColor Yellow
        Write-Host "`nLogin Credentials:" -ForegroundColor Yellow
        Write-Host "Email: admin@frasystem.com" -ForegroundColor White
        Write-Host "Password: admin123" -ForegroundColor White
    }
    else {
        Write-Host "`n❌ Error: $errorBody" -ForegroundColor Red
        Write-Host "`nMake sure the backend is running on port 5000" -ForegroundColor Yellow
    }
}

Write-Host "`nPress any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
