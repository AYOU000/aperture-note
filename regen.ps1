cd apps\server
npx prisma generate
cd ..\agent
prisma generate --schema ..\server\prisma\schema.prisma
cd ..\..
Write-Host "Both clients regenerated successfully!"
