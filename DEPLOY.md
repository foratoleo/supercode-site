# Deploy — supercode.tn1.top

Site estático (Astro) hospedado na **mesma VPS do `codejato.tn1.top`**, publicado via GitHub Actions e exposto por Cloudflare.

Visão geral do fluxo:

```
push na main  →  GitHub Actions (npm ci + npm run build)  →  rsync dist/ para a VPS  →  nginx serve  →  Cloudflare (supercode.tn1.top)
```

## 1. GitHub — secrets do repositório

Em `Settings > Secrets and variables > Actions`, cadastre:

| Secret | Descrição |
|---|---|
| `SSH_HOST` | IP/host da VPS (o mesmo do codejato) |
| `SSH_USER` | usuário SSH de deploy |
| `SSH_PRIVATE_KEY` | chave privada com acesso à VPS |
| `SSH_PORT` | (opcional) porta SSH; padrão `22` |
| `DEPLOY_PATH` | web root servido pelo nginx (ex.: `/var/www/supercode`) |

Sugestão: gerar uma chave dedicada ao deploy e adicionar a pública ao `~/.ssh/authorized_keys` do usuário na VPS.

## 2. VPS — nginx

1. Criar o web root: `sudo mkdir -p /var/www/supercode && sudo chown $USER:$USER /var/www/supercode`
2. Instalar o vhost de `deploy/nginx.supercode.conf` (ajustar TLS para espelhar o codejato):
   ```bash
   sudo cp deploy/nginx.supercode.conf /etc/nginx/sites-available/supercode.tn1.top
   sudo ln -s /etc/nginx/sites-available/supercode.tn1.top /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```
3. TLS: usar a mesma abordagem do codejato (Let's Encrypt/certbot **ou** Cloudflare Origin Certificate).

## 3. Cloudflare — DNS

Na zona `tn1.top`, criar o registro:

| Tipo | Nome | Conteúdo | Proxy |
|---|---|---|---|
| `A` | `supercode` | IP da VPS | Proxied (nuvem laranja) |

(Se o codejato usa `CNAME`, espelhar o mesmo padrão.) Garantir o modo SSL/TLS igual ao do codejato (Full/Full-Strict).

## 4. Primeiro deploy

- Automático: fazer `push` na `main` (ou disparar o workflow manualmente em Actions → Run workflow).
- Verificar: `https://supercode.tn1.top` deve responder com o site.

## Deploy manual (alternativa, sem CI)

```bash
npm run build
rsync -avz --delete dist/ USER@VPS:/var/www/supercode/
```
