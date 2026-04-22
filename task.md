# Plano de Implementação: Construtor de Páginas (Live Preview)

## Objetivo
Criar a rota `/criar` contendo um construtor passo a passo (Step-by-Step) onde o usuário configura sua Página de Amor e visualiza as alterações em tempo real no mockup hiper-realista do iPhone.

## Estrutura de Estado (React State)
Precisaremos gerenciar os seguintes dados em tempo real:
- `slug` (Link da página: dearyou.com.br/nome-da-pagina)
- `title` (Título: "Para o amor da minha vida")
- `date` (Data de início do relacionamento para o contador)
- `theme` (Romance, Mãe, Amizade - define as cores e fontes do preview)
- `photos` (Array de imagens para o carrossel)
- `spotifyUrl` (Link da música)
- `message` (Texto final)

## Arquitetura da Interface (Split Screen)

### Lado Esquerdo (Formulário Multi-Step)
Um wizard interativo com barra de progresso no topo.
- **Passo 1:** Definição do Link e Título.
- **Passo 2:** Data do Relacionamento e Escolha do Tema.
- **Passo 3:** Upload de Fotos (Carrossel).
- **Passo 4:** Trilha Sonora (Spotify) e Mensagem de Amor.

### Lado Direito (Live Preview)
Reaproveitaremos o chassi do nosso **iPhone Mockup** (criado na Landing Page).
- Criaremos um sub-componente genérico `<PhonePreview data={formData} />`.
- Este componente receberá os dados digitados e renderizará o interior da tela do celular exatamente como ficará na versão final do site, usando as cores e fontes condicionadas pelo `theme` selecionado.

## Fluxo de Continuidade (Edge Case)
Se o usuário preencher tudo e clicar em "Finalizar" mas **não estiver logado**:
- Salvaremos o progresso no `localStorage` do navegador.
- Redirecionaremos para `/cadastro`.
- Após o cadastro, recuperaremos os dados e salvaremos no Banco de Dados (Supabase).

## Próximos Passos
1. Criar o componente isolado `PhonePreview.tsx` na pasta de componentes.
2. Construir a página `src/app/criar/page.tsx` com o controle de passos (Steps).
3. Integrar os inputs com a atualização em tempo real do preview.
