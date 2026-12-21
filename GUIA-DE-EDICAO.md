# Guia de edição do site

Este guia explica as alterações mais comuns. Você não precisa saber programar: todo o conteúdo fica em arquivos de texto simples, separados do design.

## 1. Onde fica cada coisa

| O que você quer mudar | Arquivo |
|---|---|
| Foto e frase da página inicial | `_data/pt/inicio.yml` |
| Texto do currículo e foto de rosto | `_data/pt/curriculo.yml` |
| Produções em destaque | `_data/pt/destaques.yml` |
| Fotos ao lado do título das abas | campo `imagens:` em `destaques.yml`, `falas.yml` e `links.yml`; campo `imagem:` em `contato.yml` |
| Vídeos (mesas-redondas e videoaulas) | `_data/pt/falas.yml` |
| Instituições e grupos | `_data/pt/links.yml` |
| Texto e campos da página de contato | `_data/pt/contato.yml` |
| Lattes, ORCID, Google Acadêmico, Academia.edu, LinkedIn | `_data/perfis.yml` |
| Nomes do menu e textos dos botões | `_data/pt/interface.yml` |
| Versões em inglês e espanhol | mesmos arquivos em `_data/en/` e `_data/es/` |
| Cores e fontes | `assets/css/marca.css` |
| E-mail, chave do formulário e idiomas | `_config.yml` |

Os demais arquivos controlam a estrutura e o visual. Não é preciso abri-los.

## 2. Como editar pelo site do GitHub

1. Entre no seu repositório do site em github.com.
2. Clique na pasta e depois no arquivo que quer mudar (veja a tabela acima).
3. Clique no ícone de lápis (Edit) no canto direito.
4. Altere o texto.
5. Clique no botão verde **Commit changes** e confirme.
6. Aguarde de 1 a 2 minutos e recarregue o site. A alteração aparece sozinha.

## 3. Regras de escrita nos arquivos `.yml`

Os arquivos `.yml` são listas no formato `campo: valor`. Três cuidados evitam quase todos os erros:

- **Mantenha os espaços do começo da linha** exatamente como estão. Eles indicam o que pertence a quê.
- **Use aspas** quando o texto tiver dois-pontos (`:`). Ex.: `titulo: "Entre a história e a memória: o curso técnico..."`
- Linhas que começam com `#` são comentários: o site ignora.

## 4. Tarefas comuns

### Incluir uma produção em Destaques
Abra `_data/pt/destaques.yml`, copie um bloco inteiro (da linha `- tipo:` até a linha `link:`), cole logo abaixo de `itens:` e troque os textos. A ordem no arquivo é a ordem no site.

### Retirar uma produção
Apague o bloco inteiro dela, do `- tipo:` até o `link:`.

### Incluir um vídeo
Em `_data/pt/falas.yml`, copie um bloco da lista `midia:` (para mesas e entrevistas) ou uma linha `- titulo:` / `link:` dentro de uma série de videoaulas. Links do YouTube geram a miniatura automaticamente.

### Trocar ou incluir fotos
1. No repositório, abra a pasta `assets/fotos`.
2. Clique em **Add file > Upload files** e envie a imagem. Use nomes sem acento e sem espaço, ex.: `fran-rosto.jpg`.
3. No arquivo da página, escreva o caminho no campo `foto`. Ex.: `foto: assets/fotos/fran-rosto.jpg`
4. Tamanho recomendado: até 1600 px no lado maior e menos de 500 KB. O site TinyPNG (tinypng.com) reduz o peso sem perder qualidade visível.

**Foto recortada da página inicial** (efeito do site Terra Preta, com contorno branco em volta da pessoa): a foto precisa ser **PNG com fundo transparente**. Para remover o fundo de graça: remove.bg ou a ferramenta "Remover fundo" do Canva. Para deixar em preto e branco, mude `foto_preto_e_branco: false` para `true`.

### Mudar uma cor
Abra `assets/css/marca.css` e troque o código da cor (ex.: `#6a2c4b`). A mudança vale para o site inteiro.

### Ativar o formulário de contato
O site é estático (não tem servidor), então o envio das mensagens passa por um serviço gratuito, o **Web3Forms** (250 mensagens por mês no plano grátis).
1. Acesse web3forms.com e crie a chave de acesso com o e-mail **franciele.fraga@ufpel.edu.br**.
2. Copie a chave que chega por e-mail.
3. Em `_config.yml`, cole a chave entre as aspas: `web3forms_chave: "sua-chave-aqui"`.
As mensagens do formulário passam a chegar nesse e-mail. Essa chave pode ficar visível no site: ela só permite enviar mensagens para você.

### Textos em inglês e espanhol
O português é o idioma principal. Os botões PT, EN e ES no menu lateral trocam o idioma da página que está aberta.
- Os textos em inglês ficam em `_data/en/` e os em espanhol em `_data/es/`, com os mesmos nomes de arquivo da pasta `_data/pt/`.
- **Ao mudar ou incluir algo em português, faça a mesma mudança nas pastas `en` e `es`.** Para incluir um destaque, por exemplo, copie o bloco nos três arquivos `destaques.yml` e traduza só o tipo e os temas. Os títulos das publicações ficam no idioma original.
- Uma IA traduz bem um arquivo inteiro: cole o arquivo em português e peça para traduzir só os textos, mantendo os nomes dos campos e os espaços.

## 5. Usar uma IA para editar
Copie o conteúdo do arquivo `.yml` para a IA (Claude, ChatGPT ou outra), peça a alteração e peça que ela **mantenha exatamente o mesmo formato e os espaços**. Cole o resultado de volta no GitHub.

## 6. Se algo der errado
Se o site não atualizar depois de alguns minutos, provavelmente um `.yml` ficou com erro de formato. No GitHub, abra a aba **Actions**: o item com um X vermelho mostra o arquivo com problema. Para voltar à versão anterior de um arquivo, abra o arquivo, clique em **History** e copie o texto da versão que funcionava.

## Contador de visitas (GoatCounter)

O site conta as visitas pelo GoatCounter. O painel completo fica em https://francielefraga.goatcounter.com (entre com a sua conta) e só você vê.
O total de visitas do site inteiro também aparece no rodapé de todas as páginas, por exemplo "● 1.248 visitas desde dez. 2026".

- Para o número aparecer, a opção "Allow adding visitor counts on your website" precisa estar ligada nas configurações (Settings) do GoatCounter. Se ela for desligada, o contador some do rodapé sozinho, sem quebrar nada.
- Para tirar só o número do rodapé e continuar contando: em `_config.yml`, troque `contador_visivel: true` por `contador_visivel: false`.
- Para desligar o GoatCounter por completo: em `_config.yml`, troque `goatcounter: "francielefraga"` por `goatcounter: ""`.
- O texto ao lado do número fica em `_data/pt/interface.yml` (e en/es), na linha `contador:`.
- O GoatCounter atualiza o total de tempos em tempos (pode levar algumas horas), então o número do rodapé não muda a cada visita.
