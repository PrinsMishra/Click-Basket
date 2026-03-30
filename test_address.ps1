$headers = @{ "Content-Type" = "application/json" }
$body = @{
    name = "Test User"
    email = "test4@test.com"
    password = "password"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:8080/api/auth/register" -Method Post -Headers $headers -Body $body
$token = $response.token

Write-Host "Token: $token"

$addressBody = @{
    fullAddress = "Test Address"
    flatNumber = "123"
    latitude = 12.34
    longitude = 56.78
} | ConvertTo-Json

$authHeaders = @{
    "Content-Type" = "application/json"
    "Authorization" = "Bearer $token"
}

try {
    $res = Invoke-RestMethod -Uri "http://localhost:8080/api/addresses" -Method Post -Headers $authHeaders -Body $addressBody
    Write-Host "Success:"
    $res | ConvertTo-Json
} catch {
    Write-Host "Error details:"
    $_.Exception.Response | Select-Object StatusCode, StatusDescription
    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    Write-Host $reader.ReadToEnd()
}
