# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Publicar na Vercel

1. No Lovable, abra **Configurações → GitHub → Conectar** e conclua a criação do repositório do projeto.
2. Na [Vercel](https://vercel.com/new), escolha **Add New → Project**, conecte sua conta GitHub e importe esse repositório.
3. Use **Framework Preset: Other**, a pasta raiz do repositório e Node.js 22.x. Não defina manualmente uma pasta de saída: o Nitro gera o formato nativo da Vercel em `.vercel/output`.
4. Os comandos de instalação e publicação estão em `vercel.json`. Clique em **Deploy**.
5. Após a publicação, confira a página inicial, as imagens dos cursos, o link de cadastro e a liberação do convite após a confirmação.

Esta página não precisa de chaves privadas nem de banco de dados. As imagens continuam armazenadas na Lovable; a Vercel encaminha as requisições dessas imagens para o endereço do projeto configurado em `vercel.json`. Mantenha o projeto e os arquivos de mídia ativos na Lovable.

As próximas alterações enviadas ao repositório conectado podem gerar novas publicações na Vercel, conforme a configuração da integração GitHub. O botão Publicar do Lovable publica na hospedagem da Lovable, não na Vercel.
