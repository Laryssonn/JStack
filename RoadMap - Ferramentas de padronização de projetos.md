Editorconfig - Criado automaticamente pela extenção.
ESLint - Necessário instalação e configuração.
Prettier - Comando com yarn "yarn add -D prettier eslint-config-prettier eslint-plugin-prettier", criar o arquivo ".prettierrc".
Lint-staged - Comando com yarn "yarn add -D lint-staged"  e criar o arquivo ".lintstagedrc.json".
Husky - Comando "npx husky-init" depois executar o yarn para instalar a dependencias. 
CommitLint - Comando com yarn "yarn add -D @commitlint/cli @commitlint/config-conventional" - Comando para criar gatilho no husky para verificar a mensagem de commit "yarn husky add .husky/commit-msg 'yarn commitlint --edit ${1}'".