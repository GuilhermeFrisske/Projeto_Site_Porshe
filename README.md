<div align="center">

# PORSCHE EXPERIENCE

### Uma experiência automotiva digital — design, tecnologia e interação em 3D.

<p>
  <img src="https://img.shields.io/badge/STATUS-EM%20DESENVOLVIMENTO-b71924?style=for-the-badge" alt="Status: em desenvolvimento" />
  <img src="https://img.shields.io/badge/REACT-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TYPESCRIPT-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/THREE.JS-3D%20WEB-ffffff?style=for-the-badge&logo=threedotjs&logoColor=black" alt="Three.js" />
</p>

**Projeto independente de estudo e portfólio. Não possui vínculo oficial com a Porsche.**

</div>

---

## Sobre o projeto

O **Porsche Experience** é um projeto pessoal de desenvolvimento web inspirado no universo dos carros esportivos e na experiência digital de configuradores automotivos.

A proposta é transformar um site inicialmente desenvolvido com HTML e CSS em uma experiência mais moderna, combinando uma interface visual marcante com tecnologias de desenvolvimento front-end e recursos 3D interativos.

O repositório preserva a versão original e mantém a nova aplicação React em uma pasta separada, permitindo acompanhar a evolução do projeto sem perder o trabalho inicial.

## Destaques

| Recurso | Descrição |
| --- | --- |
| Interface premium | Layout escuro, detalhes em vermelho e tipografia moderna. |
| Experiência 3D | Cena interativa construída com Three.js e React Three Fiber. |
| Personalização | Opções demonstrativas de cores para a carroceria e estilos de rodas. |
| Interação | Rotação do veículo com o mouse. |
| Responsividade | Estrutura adaptada para desktop e dispositivos móveis. |
| Evolução contínua | Base preparada para receber um modelo 3D real e novas funcionalidades. |

## Tecnologias utilizadas

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-black?style=flat-square&logo=threedotjs&logoColor=white)

</div>

- **HTML5 e CSS3:** estrutura e estilos da versão original.
- **React:** construção da interface baseada em componentes.
- **TypeScript:** tipagem e organização do código.
- **Vite:** ambiente de desenvolvimento e build.
- **Three.js:** renderização da experiência tridimensional.
- **React Three Fiber e Drei:** integração do Three.js com React e recursos auxiliares para a cena.

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.
- Git instalado para clonar o repositório.

### Instalação

```bash
git clone https://github.com/GuilhermeFrisske/Projeto_Site_Porshe.git
cd Projeto_Site_Porshe/porsche-app
npm install
npm run dev
```

Depois, abra no navegador o endereço local apresentado pelo Vite.

Para gerar a versão de produção:

```bash
npm run build
```

## Estrutura do repositório

```text
Projeto_Site_Porshe/
├── css/                    # Estilos do site original
├── html/                   # Páginas HTML originais
├── imagens/                # Imagens da primeira versão
└── porsche-app/             # Aplicação React
    ├── public/
    │   └── models/          # Espaço reservado para modelos 3D
    ├── src/
    │   ├── styles/          # Estilos da aplicação
    │   ├── App.tsx          # Interface e experiência 3D
    │   └── main.tsx         # Inicialização do React
    ├── index.html
    └── package.json
```

## Próximos passos

- [ ] Integrar um modelo 3D real em formato GLB ou GLTF.
- [ ] Refinar materiais, iluminação e detalhes do veículo.
- [ ] Desenvolver a visualização do interior.
- [ ] Expandir as opções de personalização.
- [ ] Melhorar acessibilidade e experiência em dispositivos móveis.
- [ ] Publicar uma demonstração online.

## Objetivo e aprendizado

Este projeto faz parte da minha jornada de aprendizado em desenvolvimento de software. Durante sua evolução, estou praticando componentização, organização de projetos, interfaces responsivas, TypeScript e integração de recursos gráficos 3D na web.

A intenção é construir uma aplicação cada vez mais completa e apresentar, de forma prática, minha evolução em desenvolvimento front-end.

---

<div align="center">

**Desenvolvido por [Guilherme Frisske](https://github.com/GuilhermeFrisske)**

*Em constante evolução. 🚘*

</div>
