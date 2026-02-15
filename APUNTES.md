# Imports y comandos del PDF

## Express - framework para crear el servidor
import express from 'express'

## CORS - permitir peticiones desde otros dominios
import cors from 'cors'

## Crypto - generar IDs únicos (UUID)
import crypto from 'node:crypto'

## FS - leer/escribir archivos - Usar solo si quieres encriptar los IDs
import fs from 'node:fs'

## Zod - validar datos
import z from 'zod'

------------------------------------------------------------

# Comandos NPM

## Inicializar proyecto
npm init

## Instalar dependencias
npm i express -E   --------  Express (versión exacta)
npm i cors         --------  CORS
npm i zod -E       --------  Zod para validación

## Ejecutar servidor
node app.mjs             --------  Normal
node --watch app.mjs     --------  Auto-reinicio al guardar

------------------------------------------------------------


# Status Codes más importantes

## 2xx - Éxito
### 200 OK - Petición exitosa (GET, PUT, PATCH)
res.status(200).json(data)

### 201 Created - Recurso creado exitosamente (POST)
res.status(201).json(newHero)

------------------------------------------------------------
## 4xx - Errores del Cliente
### 400 Bad Request - Datos inválidos/mal formateados
res.status(400).json({ error: 'Invalid data' })

### 404 Not Found - Recurso no encontrado
res.status(404).json({ error: 'Superhero not found' })

------------------------------------------------------------

## 5xx - Errores del Servidor
### 500 Internal Server Error - Error en el servidor
res.status(500).json({ error: 'Server error' })

