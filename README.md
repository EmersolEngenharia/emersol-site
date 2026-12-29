# Site institucional da Emersol Engenharia

Publicado em https://emersol.com.br, no VPS (Plesk).

## Desenvolvimento local

Requer Node.js e npm.

```sh
git clone https://github.com/EmersolEngenharia/emersol-site.git
cd emersol-site
npm install
npm run dev
```

`npm run build` gera a versão de produção em `dist/`.

## Tecnologias

O projeto usa:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Deploy no VPS (Plesk)

A publicação do site institucional fica em [`.github/workflows/deploy-site.yml`](.github/workflows/deploy-site.yml). O Actions gera o `dist/` com Vite e envia essa pasta por rsync/SSH. O job não publica nada enquanto a variável de repositório `DEPLOY_VPS` não estiver definida como `true` — isso vale para push na `main` e para o disparo manual.

O destino é o `https://emersol.com.br`. O domínio `emersol.ai` tem outra página e não é tocado por este deploy.

### Secrets

Em **Settings → Secrets and variables → Actions → Secrets**, neste repositório:

| Nome | Função |
| --- | --- |
| `VPS_HOST` | IP ou hostname SSH do Plesk |
| `VPS_USER` | usuário SSH com permissão de escrita no destino |
| `VPS_SSH_KEY_B64` | chave privada em base64, numa linha só (formato preferido) |
| `VPS_SSH_KEY` | chave privada em texto; usada somente se `VPS_SSH_KEY_B64` estiver vazio |
| `SITE_VPS_PATH` | diretório do site institucional no VPS |

`VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY_B64` e `VPS_SSH_KEY` usam os mesmos nomes do repositório `EmersolEngenharia/emersoft-emersol-ai`. Secrets de repositório não são herdados: os valores precisam existir aqui também.

`SITE_VPS_PATH` é exclusivo deste site. O destino do Emersoft continua no secret `VPS_PATH` do outro repositório. Um exemplo de docroot institucional é `/var/www/vhosts/emersol.com.br/httpdocs`; confirme o caminho no Plesk. O workflow interrompe o envio se `SITE_VPS_PATH` estiver vazio, não for uma pasta do `emersol.com.br` ou contiver `app.emersol.ai` ou `emersoft`. O `VPS_USER` precisa ter escrita nessa pasta.

### Variável

Em **Settings → Secrets and variables → Actions → Variables**:

| Nome | Função |
| --- | --- |
| `DEPLOY_VPS` | `true` habilita o deploy. Sem esse valor o job é ignorado. |

### Checagem e o que o rsync preserva

Depois do envio, o workflow exige HTTP 200 em `https://emersol.com.br` e que o HTML servido use o JS gerado naquela execução. A checagem passa quando o WWW-Root de `emersol.com.br` é a pasta de `SITE_VPS_PATH`.

O rsync apaga arquivos antigos somente em `assets/`. O restante da pasta no servidor é preservado.
