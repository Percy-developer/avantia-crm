@echo off
echo ========================================
echo   Inicializando Avantia CRM Local
echo ========================================
echo.

echo [1/4] Generando Prisma Client...
call npm run db:generate
if %errorlevel% neq 0 (
    echo ERROR: Fallo al generar Prisma Client
    pause
    exit /b 1
)
echo OK!
echo.

echo [2/4] Creando tablas en la base de datos...
call npm run db:push
if %errorlevel% neq 0 (
    echo ERROR: Fallo al crear las tablas
    echo VERIFICA que DATABASE_URL en .env sea correcto
    pause
    exit /b 1
)
echo OK!
echo.

echo [3/4] Poblando datos iniciales...
call npm run db:seed
if %errorlevel% neq 0 (
    echo ERROR: Fallo al poblar datos
    pause
    exit /b 1
)
echo OK!
echo.

echo [4/4] Iniciando servidor de desarrollo...
echo.
echo ========================================
echo   Sistema iniciado exitosamente!
echo ========================================
echo.
echo Abre tu navegador en: http://localhost:3000
echo.
echo Credenciales de prueba:
echo   Admin: admin@avantiacrm.com / Admin123!
echo   Comercial: comercial@avantiacrm.com / Comercial123!
echo.
echo Presiona Ctrl+C para detener el servidor
echo ========================================
echo.

call npm run dev
