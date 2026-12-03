# Guia Rápido de Atualização (Cheatsheet Kingslityc)

Este documento reúne os comandos necessários para atualizar o ambiente de **Homologação** (testes) e **Produção**, além de documentar os reforços de segurança aplicados.

---

## 1. Atualizar Ambiente de Homologação (Staging / Testes)

Quando fizer alterações no código local e quiser testar no ambiente de homologação:

```bash
# 1. Trocar para a branch de homologação
git checkout staging

# 2. Mesclar alterações mais recentes (se aplicável) e fazer commit
git add .
git commit -m "feat/fix: descricao da alteracao"

# 3. Enviar para o GitHub (branch staging)
git push origin staging

# 4. Gerar o build da aplicação
npm run build

# 5. Enviar os arquivos compilados para a homologação na VPS
scp -i "C:\Users\gabriel\Documents\oraclekeys\ssh-key-2026-11-07.key" -r dist/* ubuntu@147.15.72.151:/opt/kingslityc-site-staging/public/

# 6. Ajustar permissões na VPS para evitar erro 403 Forbidden
ssh -i "C:\Users\gabriel\Documents\oraclekeys\ssh-key-2026-11-07.key" ubuntu@147.15.72.151 "sudo chmod -R 755 /opt/kingslityc-site-staging/public && sudo find /opt/kingslityc-site-staging/public -type f -exec chmod 644 {} +"
```

> **Acesso**: [`https://kingslityc.com.br/homolog/`](https://kingslityc.com.br/homolog/)

---

## 2. Atualizar Ambiente de Produção (Main)

Após validar a alteração em homologação e querer publicar no site oficial:

```bash
# 1. Trocar para a branch main e unir com staging
git checkout main
git merge staging

# 2. Enviar a versão final para o GitHub (branch main)
git push origin main

# 3. Gerar o build da aplicação
npm run build

# 4. Enviar os arquivos compilados para a produção na VPS
scp -i "C:\Users\gabriel\Documents\oraclekeys\ssh-key-2026-11-07.key" -r dist/* ubuntu@147.15.72.151:/opt/kingslityc-site/public/

# 5. Ajustar permissões na VPS para garantir acesso sem erro 403
ssh -i "C:\Users\gabriel\Documents\oraclekeys\ssh-key-2026-11-07.key" ubuntu@147.15.72.151 "sudo chmod -R 755 /opt/kingslityc-site/public && sudo find /opt/kingslityc-site/public -type f -exec chmod 644 {} +"
```

> **Acesso**: [`https://kingslityc.com.br`](https://kingslityc.com.br)

---

## 3. Atualizar Backend (API de Contato / Resend)

O backend (`server.js`, rota `/api/contact`) roda como um container Docker separado
(`kingslityc_api`), na mesma rede `proxy` do nginx-proxy-manager. Ele **não** faz parte
do build estático (`dist/`) — precisa ser atualizado à parte sempre que `server.js` ou
`src/emails/` mudarem.

```bash
# 1. Enviar os arquivos do backend para a VPS
scp -i "C:\Users\gabriel\Documents\oraclekeys\ssh-key-2026-11-07.key" Dockerfile package.json package-lock.json server.js ubuntu@147.15.72.151:/opt/kingslityc-site/api/
scp -i "C:\Users\gabriel\Documents\oraclekeys\ssh-key-2026-11-07.key" src/emails/*.tsx ubuntu@147.15.72.151:/opt/kingslityc-site/api/src/emails/

# 2. Rebuildar e reiniciar o container na VPS
ssh -i "C:\Users\gabriel\Documents\oraclekeys\ssh-key-2026-11-07.key" ubuntu@147.15.72.151 "cd /opt/kingslityc-site && sudo docker compose build kingslityc_api && sudo docker compose up -d kingslityc_api"
```

O `.env` de produção (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_RECIPIENT_EMAIL`)
fica em `/opt/kingslityc-site/api/.env` na VPS — só precisa reenviar se essas variáveis
mudarem.

A rota `/api` do domínio `kingslityc.com.br` é roteada pro container via **Custom
Location** no nginx-proxy-manager (`http://147.15.72.151:81/`): edite o Proxy Host de
`kingslityc.com.br` → aba **Custom Locations** → `/api` → `kingslityc_api:3000`.

> Homologação (staging) ainda não tem esse backend configurado — o `/api/contact` só
> funciona em produção por enquanto.

---

## 4. Segurança Aplicada na Landing Page (Nginx Proxy Manager)

Foram aplicados **Headers HTTP de Segurança** para proteger o site contra ataques comuns:

- **X-Frame-Options (`SAMEORIGIN`)**: Impede que o site seja incorporado em iframes maliciosos (proteção contra *Clickjacking*).
- **X-Content-Type-Options (`nosniff`)**: Bloqueia interpretação incorreta de tipos de arquivos (*MIME-type sniffing*).
- **X-XSS-Protection (`1; mode=block`)**: Ativa o filtro XSS do navegador em caso de tentativas de injeção de código.
- **Referrer-Policy (`strict-origin-when-cross-origin`)**: Protege a privacidade das URLs nas requisições do usuário.
- **Permissions-Policy**: Desativa o acesso desnecessário à câmera, microfone e geolocalização do usuário pelo navegador.

## Publicação de 03/12/2026

Repositório: https://github.com/joaogabrielmonte/kingslityc (branch `main`).

Antes de publicar, executar `npm run build` e a verificação de tipos descrita no README.
A publicação do frontend não exige reiniciar a API.

- Guardar backup de `/opt/kingslityc-site/public` em `/opt/kingslityc-site/backups/`.
- Enviar a build para uma pasta em `/opt/kingslityc-site/releases/` e conferir os hashes.
- Copiar os assets primeiro, preservando os assets antigos para sessões abertas.
- Publicar `index.html` por último, com rename no mesmo filesystem.
- Validar `/`, `/sistemas`, `/hardware`, `/protheus`, `/contato`, arquivos JS/CSS e `/api/health?format=json` por HTTPS.

O arquivo `deploy/nginx.conf` configura o fallback do React Router e evita cache do
HTML. Em produção ele fica em `/opt/kingslityc-site/nginx.conf`, montado pelo
`/opt/kingslityc-site/docker-compose.override.yml` (modelo em `deploy/`).
Para aplicar a configuração: `docker compose up -d --no-deps kingslityc_site`.

Para rollback do frontend, extrair o backup para uma pasta temporária, copiar os
assets para `public/` e substituir o `index.html` por último. O backup da configuração
anterior do Nginx também fica em `backups/`. Não substituir a pasta `public` por rename:
o bind mount do container aponta para o diretório existente.
