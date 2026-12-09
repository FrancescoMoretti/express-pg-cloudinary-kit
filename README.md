# express-mysql-cloudinary-kit

Libreria di moduli backend condivisi per applicazioni Node.js/Express con database PostgreSQL (Aiven) e storage immagini su Cloudinary.

## Installazione

```bash
npm install github:FrancescoMoretti/express-mysql-cloudinary-kit
```

## Moduli

**Database**
- `createPool(config)` — crea un pool `pg` con SSL, a partire da host/porta/utente/password/database/certificato (con default per `connectionLimit`)
- `keepAlive(pool)` — ping periodico (ogni 12h) per evitare il timeout della connessione

**Cloudinary**
- `createCloudinary(config)` — configura il client Cloudinary e restituisce `{cloudinary, upload, uploadToCloudinary}`: `upload` è il middleware multer pronto (whitelist MIME, limiti di dimensione/numero file), `uploadToCloudinary` carica un buffer e restituisce `{imageUrl, publicId}`
- `gestioneErroriUpload` — middleware Express per intercettare e tradurre in JSON gli errori di multer

**Setup app**
- `errorHandler` — error-handling middleware generico (500)
- `createNotFoundHandler(publicDir)` — middleware 404
- `createFaviconHandler(faviconPath)` — handler per `/favicon.ico`
- `createLoginLimiter(opzioni)` / `createPublicLimiter(opzioni)` — rate limiter pronti per login e per endpoint pubblici

**Sicurezza**
- `hashPassword(password)` — hashing con bcrypt

**Validazione**
- `validaStringa`, `validaUrl`, `validaUrlSocial`, `validaPassword`

**Utility**
- `filtro` — prepara clausola where e parametri per filtrare liste di contenuti con più campi

**Frontend condiviso** (serviti come asset statici da `client/`)
- `escapeHTML` — sanitizzazione HTML, utilizzabile sia lato server (richiesta) sia lato browser (script incluso in pagina)
- `slider.js` — slider immagini riutilizzabile

## Utilizzo

Nel progetto che la installa:

```javascript
const {createPool, createCloudinary, validaStringa} = require('express-mysql-cloudinary-kit');

const pool = createPool({
    host: process.env.DB_HOST,
    // ...
});
```

Per gli script frontend (`escapeHTML`, `slider.js`), il progetto ospitante deve servirli come file statici, ad esempio:

```javascript
app.use('/lib', express.static(
    path.join(path.dirname(require.resolve('express-mysql-cloudinary-kit/package.json')), 'client')
));
```

## Licenza

Codice pubblicato solo a scopo dimostrativo/portfolio. Tutti i diritti riservati — vedi [LICENSE](./LICENSE).

**Autore:** Francesco Moretti ([@FrancescoMoretti](https://github.com/FrancescoMoretti))