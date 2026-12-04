# 🐳 Criando um Container de uma Aplicação Web (Apache + Docker Compose)

Projeto da **Formação Docker Fundamentals** da [DIO](https://www.dio.me/).

Uma aplicação web (HTML, CSS e JavaScript) servida por um container **Apache (httpd)**, criado com o **Docker Compose**.

## 📁 Estrutura

```
├── docker-compose.yml   # definição do serviço Apache
└── app/                 # aplicação web (montada dentro do container)
    ├── index.html
    ├── style.css
    └── script.js
```

## ⚙️ O docker-compose.yml

```yaml
services:
  web:
    image: httpd:2.4                              # imagem oficial do Apache
    container_name: app-web-apache
    ports:
      - "8080:80"                                 # porta do host : porta do container
    volumes:
      - ./app:/usr/local/apache2/htdocs/:ro       # arquivos da aplicação (somente leitura)
    restart: unless-stopped
```

- **image**: usa a imagem oficial `httpd:2.4`.
- **ports**: o Apache escuta na porta 80 do container, publicada na porta **8080** da máquina.
- **volumes**: a pasta `./app` é montada no diretório que o Apache serve (`htdocs`). Qualquer alteração nos arquivos aparece ao recarregar a página, sem recriar o container.
- **restart**: o container volta sozinho se a máquina reiniciar.

## ▶️ Como executar

Pré-requisito: **Docker** com o plugin **Compose**.

```bash
git clone https://github.com/Trotte3/docker-app-web-apache.git
cd docker-app-web-apache
docker compose up -d
```

Abra **http://localhost:8080** no navegador.

Comandos úteis:

```bash
docker compose ps        # ver o container rodando
docker compose logs -f   # acompanhar os logs do Apache
docker compose down      # parar e remover o container
```

## ✨ A aplicação

- Página responsiva explicando como o projeto funciona.
- Botão com contador de cliques e botão para alternar entre tema claro e escuro (JavaScript).
- Data atual no rodapé, gerada no navegador.

## 🛠️ Tecnologias

Docker · Docker Compose · Apache HTTP Server (httpd) · HTML · CSS · JavaScript
