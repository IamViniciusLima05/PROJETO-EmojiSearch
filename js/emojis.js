/* Base de emojis com nomes e palavras-chave em português. Formato: "emoji|nome|palavras extras" */
const CATEGORIAS = {
  rostos: ['Rostos', `😀|sorriso|feliz alegre contente
😃|sorriso aberto|feliz alegria
😄|sorriso com olhos felizes|alegre risada
😁|sorrisão|dentes feliz
😆|gargalhada|rindo muito haha
😅|riso nervoso|suor ufa alívio
🤣|rolando de rir|kkkk muito engraçado
😂|chorando de rir|kkk lágrimas engraçado
🙂|sorriso leve|ok tranquilo
🙃|de cabeça para baixo|ironia sarcasmo
😉|piscadinha|piscar brincadeira
😊|sorriso tímido|fofo corado
😇|anjinho|inocente auréola
🥰|apaixonado|corações amor carinho
😍|olhos de coração|amei apaixonado
🤩|deslumbrado|estrelas uau incrível
😘|beijo|mandando beijo amor
😋|delícia|gostoso comida língua
😛|língua de fora|brincadeira
😜|piscando com língua|zoeira doido
🤪|maluco|doido zoeira
🤑|dinheiro na boca|rico grana
🤗|abraço|abraçar carinho
🤭|ops|risadinha mão na boca
🤫|silêncio|segredo psiu
🤔|pensando|dúvida hmm
🫡|continência|sim senhor respeito
🤐|boca fechada|zíper segredo
🤨|desconfiado|sobrancelha suspeito
😐|neutro|sem expressão
😑|sem expressão|tédio
😶|sem boca|calado sem palavras
🙄|revirando os olhos|tédio aff
😏|sorriso de canto|malicioso
😬|careta|constrangido nervoso
😮‍💨|suspiro|alívio cansado
😌|aliviado|calma paz
😔|pensativo|triste cabisbaixo
😪|sonolento|sono
🤤|babando|vontade fome
😴|dormindo|sono zzz
😷|máscara|doente gripe
🤒|termômetro|febre doente
🤕|cabeça enfaixada|machucado
🤢|enjoado|náusea nojo
🤮|vomitando|nojo
🥵|calor|quente suando
🥶|frio|congelando gelado
🥴|tonto|bêbado zonzo
😵‍💫|confuso|tonto espiral
🤯|cabeça explodindo|chocado mente explodiu
🤠|caubói|chapéu
🥳|festa|aniversário comemorar
🥸|disfarce|óculos bigode
😎|óculos escuros|legal estiloso
🤓|nerd|óculos estudioso
🧐|monóculo|analisando
😕|confuso|chateado
😟|preocupado|aflito
🙁|um pouco triste|chateado
😮|boca aberta|surpreso uau
😲|espantado|chocado
😳|envergonhado|corado vergonha
🥺|olhos pidões|por favor fofo
🥹|segurando o choro|emocionado
😨|com medo|assustado
😰|ansioso|nervoso suor
😢|chorando|triste lágrima
😭|chorando muito|aos prantos
😱|gritando de medo|pânico susto
😖|frustrado|confuso
😣|perseverante|esforço
😞|decepcionado|triste
😓|suando frio|preocupado
😩|cansado|exausto
😫|muito cansado|exausto
🥱|bocejo|sono tédio
😤|bufando|irritado orgulho
😡|bravo|raiva irritado
😠|zangado|raiva
🤬|xingando|palavrão raiva
😈|diabinho|travesso
💀|caveira|morri de rir morto
💩|cocô|merda
🤡|palhaço|bobo
👻|fantasma|assustador halloween
👽|alienígena|et
🤖|robô|máquina`],
  gestos: ['Gestos e pessoas', `👋|tchau|acenando oi olá
🤚|mão levantada|pare
✋|mão aberta|pare toca aqui
👌|ok|perfeito certo
🤌|dedos juntos|italiano o que
✌️|paz|vitória dois
🤞|dedos cruzados|sorte torcendo
🤟|te amo|rock
🤘|rock|metal
🤙|me liga|hang loose
👈|apontando para a esquerda|
👉|apontando para a direita|
👆|apontando para cima|
👇|apontando para baixo|
☝️|um|atenção indicador
👍|joinha|positivo legal curti
👎|negativo|não gostei
✊|punho|força
👊|soco|bate aqui
👏|palmas|aplausos parabéns
🙌|mãos para o alto|comemorar aleluia
🫶|coração com as mãos|amor carinho
👐|mãos abertas|abraço
🤝|aperto de mão|acordo parceria combinado
🙏|mãos juntas|por favor obrigado reza amém
✍️|escrevendo|anotar
💅|unhas|esmalte plena
💪|músculo|força academia treino
🧠|cérebro|inteligente mente
👀|olhos|olhando vendo
👁️|olho|ver
👄|boca|beijo
👶|bebê|criança neném
🧒|criança|menino menina
👦|menino|garoto
👧|menina|garota
🧑|pessoa|gente
👨|homem|
👩|mulher|
🧓|pessoa idosa|vovó vovô
👴|idoso|vovô avô
👵|idosa|vovó avó
👮|policial|polícia
👷|operário|obra construção
👩‍⚕️|médica|saúde doutora
👨‍⚕️|médico|saúde doutor
👩‍🎓|formanda|formatura estudante
👩‍🏫|professora|escola aula
👨‍🍳|cozinheiro|chef
👩‍💻|programadora|computador tecnologia
👨‍💻|programador|computador dev
🧑‍🚀|astronauta|espaço
🦸|super-herói|herói
🧙|mago|bruxo
🧛|vampiro|
🧜|sereia|
🙋|levantando a mão|eu pergunta
🙅|não|proibido
🙆|ok com os braços|
🤷|dar de ombros|sei lá tanto faz
🤦|mão na testa|vergonha alheia facepalm
🏃|correndo|corrida
🚶|andando|caminhada
💃|dançando|dança festa
🕺|dançarino|dança
🧘|meditação|yoga calma
👪|família|pais filhos
💑|casal|amor namoro
💏|beijo de casal|amor`],
  coracoes: ['Corações e símbolos', `❤️|coração|vermelho amor
🧡|coração laranja|
💛|coração amarelo|amizade
💚|coração verde|
💙|coração azul|
💜|coração roxo|
🖤|coração preto|
🤍|coração branco|
🤎|coração marrom|
💔|coração partido|triste término
❤️‍🔥|coração em chamas|paixão
💕|dois corações|amor
💞|corações girando|amor
💓|coração batendo|
💗|coração crescendo|
💖|coração brilhante|
💘|coração com flecha|cupido
💝|coração com laço|presente
💯|cem|perfeito nota máxima
✅|feito|certo ok concluído
☑️|caixa marcada|
✔️|visto|certo
❌|x|errado não cancelar
❎|botão x|
❓|interrogação|pergunta dúvida
❗|exclamação|atenção importante
‼️|dupla exclamação|
⚠️|aviso|cuidado atenção perigo
🚫|proibido|não pode
⛔|entrada proibida|pare
♻️|reciclagem|reciclar
✨|brilhos|mágica novo
⭐|estrela|favorito
🌟|estrela brilhante|
💫|tonto|estrela cadente
💥|explosão|boom
💢|raiva|
💤|zzz|sono dormir
💬|balão de fala|mensagem conversa
💭|balão de pensamento|pensando
🔔|sino|notificação
🔕|sino cortado|silêncio
➕|mais|somar
➖|menos|subtrair
➗|dividir|
✖️|multiplicar|vezes
🟢|círculo verde|
🔴|círculo vermelho|gravando
🟡|círculo amarelo|
🔵|círculo azul|
⚫|círculo preto|
⚪|círculo branco|
🆗|ok botão|
🆕|novo|novidade
🆓|grátis|free
🔝|topo|
🔥|fogo|quente top bombando
🎵|nota musical|música
🎶|notas musicais|música
➡️|seta para a direita|
⬅️|seta para a esquerda|
⬆️|seta para cima|
⬇️|seta para baixo|
🔄|setas em círculo|atualizar repetir
🔁|repetir|
📍|alfinete|local mapa
📌|tacha|fixar`],
  natureza: ['Animais e natureza', `🐶|cachorro|cão doguinho
🐱|gato|gatinho
🐭|rato|camundongo
🐹|hamster|
🐰|coelho|páscoa
🦊|raposa|
🐻|urso|
🐼|panda|
🐨|coala|
🐯|tigre|
🦁|leão|
🐮|vaca|boi
🐷|porco|
🐸|sapo|
🐵|macaco|
🙈|macaco tapando os olhos|não vi vergonha
🙉|macaco tapando os ouvidos|não ouvi
🙊|macaco tapando a boca|não falo
🐔|galinha|
🐧|pinguim|
🐦|pássaro|passarinho
🦆|pato|
🦅|águia|
🦉|coruja|
🦇|morcego|
🐺|lobo|
🐴|cavalo|
🦄|unicórnio|mágico
🐝|abelha|mel
🐛|lagarta|
🦋|borboleta|
🐌|caracol|lento
🐞|joaninha|
🐜|formiga|
🕷️|aranha|
🐢|tartaruga|devagar
🐍|cobra|serpente
🦖|dinossauro|tiranossauro
🐙|polvo|
🦑|lula|
🦀|caranguejo|
🐠|peixe tropical|
🐟|peixe|
🐬|golfinho|
🐳|baleia|
🦈|tubarão|
🐊|jacaré|crocodilo
🦒|girafa|
🐘|elefante|
🦓|zebra|
🦜|papagaio|arara
🦩|flamingo|
🐾|patinhas|pegadas pet
🌵|cacto|deserto
🎄|árvore de natal|natal
🌲|pinheiro|árvore
🌳|árvore|
🌴|coqueiro|praia palmeira
🌱|broto|planta crescer
🌿|erva|folha
🍀|trevo de quatro folhas|sorte
🍁|folha de bordo|outono
🍂|folhas caindo|outono
🌸|flor de cerejeira|primavera
🌹|rosa|flor amor
🌻|girassol|flor
🌷|tulipa|flor
🌼|flor|margarida
🌞|sol com rosto|dia
☀️|sol|calor dia
🌤️|sol entre nuvens|
⛅|parcialmente nublado|
☁️|nuvem|nublado
🌧️|chuva|chovendo
⛈️|tempestade|trovão
❄️|floco de neve|frio neve
☃️|boneco de neve|
🌈|arco-íris|
🌊|onda|mar praia
💧|gota|água
🌙|lua|noite
🌍|terra|mundo planeta
⚡|raio|energia rápido`],
  comida: ['Comida e bebida', `🍎|maçã|fruta
🍊|laranja|fruta tangerina
🍋|limão|fruta
🍌|banana|fruta
🍉|melancia|fruta verão
🍇|uva|fruta
🍓|morango|fruta
🍒|cereja|fruta
🍑|pêssego|fruta
🥭|manga|fruta
🍍|abacaxi|fruta
🥥|coco|
🥝|kiwi|fruta
🍅|tomate|
🥑|abacate|
🍆|berinjela|
🥕|cenoura|
🌽|milho|
🌶️|pimenta|picante
🥦|brócolis|
🥬|alface|verdura
🥒|pepino|
🧄|alho|
🧅|cebola|
🥔|batata|
🍞|pão|padaria
🥐|croissant|
🥖|baguete|pão francês
🧀|queijo|
🥚|ovo|
🍳|ovo frito|café da manhã
🥞|panquecas|
🥓|bacon|
🥩|carne|bife churrasco
🍗|coxa de frango|frango
🍖|carne no osso|churrasco
🌭|cachorro-quente|
🍔|hambúrguer|lanche
🍟|batata frita|
🍕|pizza|
🥪|sanduíche|lanche
🌮|taco|
🌯|burrito|wrap
🥗|salada|
🍝|macarrão|espaguete massa
🍜|lámen|sopa
🍣|sushi|japonês
🍱|bentô|marmita
🍚|arroz|
🍛|curry|
🍤|camarão frito|
🥟|pastel|dumpling
🍦|sorvete de casquinha|
🍧|raspadinha|
🍨|sorvete|
🍩|rosquinha|donut
🍪|biscoito|cookie
🎂|bolo de aniversário|aniversário
🍰|fatia de bolo|torta
🧁|cupcake|bolinho
🍫|chocolate|
🍬|bala|doce
🍭|pirulito|doce
🍯|mel|
🍿|pipoca|cinema
☕|café|cafézinho
🍵|chá|
🧃|suco de caixinha|
🥤|refrigerante|copo
🧋|chá de bolhas|bubble tea
🍺|cerveja|chopp
🍻|brinde de cerveja|saúde
🥂|brinde|champanhe comemorar
🍷|vinho|
🥃|uísque|
🍹|drinque tropical|caipirinha
🧉|chimarrão|mate gaúcho
🧊|gelo|
🥄|colher|
🍴|garfo e faca|comer restaurante
🍽️|prato|almoço jantar`],
  atividades: ['Atividades e viagem', `⚽|futebol|bola jogo
🏀|basquete|
🏈|futebol americano|
⚾|beisebol|
🎾|tênis|
🏐|vôlei|
🏓|pingue-pongue|tênis de mesa
🏸|badminton|
🥊|boxe|luva luta
🏆|troféu|campeão vitória
🥇|medalha de ouro|primeiro lugar
🥈|medalha de prata|segundo lugar
🥉|medalha de bronze|terceiro lugar
🏅|medalha|
🎯|alvo|meta objetivo
🎮|videogame|jogo controle
🕹️|joystick|jogo
🎲|dado|jogo sorte
♟️|xadrez|
🧩|quebra-cabeça|
🎨|paleta|arte pintura
🎭|teatro|máscaras
🎬|claquete|cinema filme
🎤|microfone|cantar karaokê
🎧|fone de ouvido|música
🎸|guitarra|violão rock
🎹|teclado|piano
🥁|bateria|tambor
🎉|confete|festa parabéns comemorar
🎊|bola de confete|festa
🎈|balão|aniversário festa
🎁|presente|aniversário natal
🎃|abóbora|halloween
🎆|fogos de artifício|ano novo
🏋️|levantando peso|academia treino
🚴|ciclista|bicicleta pedalar
🏊|nadando|natação piscina
🏄|surfando|surf praia
⛷️|esquiando|neve
🚗|carro|automóvel
🚕|táxi|
🚌|ônibus|
🚑|ambulância|
🚒|caminhão de bombeiros|
🚓|viatura|polícia
🏍️|moto|motocicleta
🚲|bicicleta|bike
🛴|patinete|
✈️|avião|viagem voo
🚀|foguete|lançamento rápido
🛸|disco voador|ovni
🚁|helicóptero|
⛵|veleiro|barco
🚢|navio|cruzeiro
🚂|trem|locomotiva
🚇|metrô|
🗺️|mapa|viagem
🧭|bússola|direção
🏖️|praia|férias verão
🏝️|ilha|férias
🏔️|montanha|neve
🏕️|acampamento|camping
🏠|casa|lar
🏢|prédio|escritório
🏥|hospital|
🏫|escola|
⛪|igreja|
🗽|estátua da liberdade|nova york
🗼|torre|
🎡|roda-gigante|parque
🎢|montanha-russa|parque
⛽|posto de gasolina|combustível
🚦|semáforo|sinal trânsito`],
  objetos: ['Objetos', `⌚|relógio de pulso|hora
📱|celular|telefone smartphone
💻|notebook|computador laptop
⌨️|teclado|computador
🖥️|computador|monitor
🖨️|impressora|
🖱️|mouse|
💾|disquete|salvar
💿|cd|disco
📷|câmera|foto
📸|câmera com flash|foto selfie
🎥|câmera de filmar|vídeo
📺|televisão|tv
📻|rádio|
⏰|despertador|alarme acordar
⏳|ampulheta|tempo esperando
🔋|bateria|carga
🔌|tomada|plugue energia
💡|lâmpada|ideia
🔦|lanterna|
🕯️|vela|
💸|dinheiro voando|gastos
💵|nota de dólar|dinheiro
💰|saco de dinheiro|grana
💳|cartão de crédito|pagamento
🧾|recibo|nota fiscal
💎|diamante|joia
⚖️|balança|justiça
🔧|chave inglesa|ferramenta conserto
🔨|martelo|ferramenta
🛠️|ferramentas|configurar
⚙️|engrenagem|configurações
🔒|cadeado fechado|seguro senha
🔓|cadeado aberto|
🔑|chave|senha acesso
🚪|porta|
🛏️|cama|dormir
🛋️|sofá|sala
🚽|vaso sanitário|banheiro
🚿|chuveiro|banho
🧴|loção|creme
🧹|vassoura|limpeza
🧺|cesto|roupa
🧻|papel higiênico|
🧼|sabonete|
🛒|carrinho de compras|mercado
🎒|mochila|escola
👓|óculos|
🕶️|óculos de sol|
👕|camiseta|roupa
👖|calça jeans|roupa
👗|vestido|roupa
👟|tênis|calçado
👠|salto alto|sapato
👑|coroa|rei rainha
💍|anel|casamento noivado
💄|batom|maquiagem
☂️|guarda-chuva|chuva
✉️|envelope|carta email
📧|e-mail|
📦|caixa|pacote entrega
📅|calendário|data agenda
📆|calendário de folhas|
📝|anotação|nota escrever
✏️|lápis|escrever
🖊️|caneta|
📎|clipe|anexo
✂️|tesoura|cortar
📚|livros|estudar leitura
📖|livro aberto|ler
📊|gráfico de barras|dados
📈|gráfico subindo|crescimento alta
📉|gráfico caindo|queda baixa
🔍|lupa|buscar pesquisar
💊|remédio|comprimido pílula
💉|seringa|vacina
🩺|estetoscópio|médico saúde
🧪|tubo de ensaio|ciência
🔬|microscópio|ciência
🔭|telescópio|astronomia
🗑️|lixeira|apagar lixo
🚬|cigarro|`],
  bandeiras: ['Bandeiras', `🇧🇷|bandeira do brasil|brasil
🇵🇹|bandeira de portugal|portugal
🇦🇷|bandeira da argentina|argentina
🇺🇾|bandeira do uruguai|uruguai
🇵🇾|bandeira do paraguai|paraguai
🇨🇱|bandeira do chile|chile
🇺🇸|bandeira dos estados unidos|eua
🇨🇦|bandeira do canadá|canadá
🇲🇽|bandeira do méxico|méxico
🇪🇸|bandeira da espanha|espanha
🇫🇷|bandeira da frança|frança
🇮🇹|bandeira da itália|itália
🇩🇪|bandeira da alemanha|alemanha
🇬🇧|bandeira do reino unido|inglaterra
🇯🇵|bandeira do japão|japão
🇨🇳|bandeira da china|china
🇦🇴|bandeira de angola|angola
🇲🇿|bandeira de moçambique|moçambique
🏳️‍🌈|bandeira do arco-íris|orgulho lgbt
🏁|bandeira quadriculada|chegada corrida
🚩|bandeira vermelha|alerta`]
};
