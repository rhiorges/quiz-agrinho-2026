// --- BANCO DE PERGUNTAS (13 PERGUNTAS NO TOTAL) ---
const perguntas = [
    {
        pergunta: "Qual é o principal objetivo do Programa Agrinho?",
        opcoes: [
            "Incentivar o uso de eletrónicos nas escolas rurais.",
            "Desenvolver a consciência cidadã e a sustentabilidade a partir do ambiente escolar.",
            "Ensinar apenas técnicas de plantio de soja.",
            "Organizar feiras de ciências urbanas."
        ],
        correta: 1
    },
    {
        pergunta: "O Programa Agrinho é uma iniciativa de qual instituição principal?",
        opcoes: [
            "Ministério da Tecnologia.",
            "SENAR / Federação da Agricultura.",
            "Banco Central do Brasil.",
            "Prefeituras municipais de forma isolada."
        ],
        correta: 1
    },
    {
        pergunta: "Quais temas costumam ser abordados nos materiais do Agrinho?",
        opcoes: [
            "Apenas matemática financeira avançada.",
            "Meio ambiente, saúde, segurança pessoal e ética.",
            "História do cinema internacional.",
            "Programação de jogos digitais."
        ],
        correta: 1
    },
    {
        pergunta: "Qual das seguintes ações ajuda diretamente na conservação da água no campo?",
        opcoes: [
            "Deixar sistemas de irrigação ligados sem controle.",
            "Proteger as matas ciliares perto de rios e nascentes.",
            "Descartar embalagens vazias perto de córregos.",
            "Remover toda a vegetação nativa das encostas."
        ],
        correta: 1
    },
    {
        pergunta: "O que significa o conceito de 'Sustentabilidade'?",
        opcoes: [
            "Usar os recursos naturais sem pensar nas próximas gerações.",
            "Suportar o peso de grandes construções urbanas.",
            "Suprir as necessidades do presente sem comprometer o futuro do planeta.",
            "Parar completamente a produção de alimentos no mundo."
        ],
        correta: 2
    },
    {
        pergunta: "Qual é o destino correto e seguro para as embalagens vazias de defensivos agrícolas?",
        opcoes: [
            "Queimar no fundo do quintal da propriedade.",
            "Enterrar perto de plantações.",
            "Lavar (tríplice lavagem) e devolver nos postos de recebimento autorizados.",
            "Reutilizar para guardar água de consumo doméstico."
        ],
        correta: 2
    },
    {
        pergunta: "No contexto da cidadania, qual é o papel de um aluno na comunidade?",
        opcoes: [
            "Esperar que apenas os adultos resolvam os problemas do bairro.",
            "Praticar a cooperação, o respeito mútuo e cuidar do patrimônio público.",
            "Focar apenas nos estudos, ignorando o desperdício de recursos na escola.",
            "Apenas apontar erros sem propor melhorias."
        ],
        correta: 1
    },
    {
        pergunta: "Por que a reciclagem do lixo é importante para o meio ambiente?",
        opcoes: [
            "Porque reduz a extração de novas matérias-primas e diminui o acúmulo em aterros.",
            "Porque elimina a necessidade de coleta seletiva nas cidades.",
            "Porque transforma resíduos orgânicos diretamente em combustíveis fósseis.",
            "Porque faz com que o lixo desapareça magicamente."
        ],
        correta: 0
    },
    {
        pergunta: "Qual prática agrícola ajuda a evitar a erosão do solo provocada pelas chuvas?",
        opcoes: [
            "Queimadas controladas anuais.",
            "Plantio em curvas de nível e rotação de culturas.",
            "Deixar o solo totalmente descoberto e exposto.",
            "Desmatar áreas inclinadas de morros."
        ],
        correta: 1
    },
    {
        pergunta: "O que representa a biodiversidade?",
        opcoes: [
            "A variedade de indústrias presentes em uma região.",
            "Apenas o conjunto de animais criados em fazendas.",
            "A riqueza e variedade de todas as formas de vida do planeta (plantas, animais, microrganismos).",
            "A quantidade de tecnologia usada na produção agrícola."
        ],
        correta: 2
    },
    {
        pergunta: "Qual das alternativas reflete um hábito saudável de alimentação e higiene incentivado pelo programa?",
        opcoes: [
            "Consumir alimentos ultraprocessados diariamente.",
            "Lavar bem as mãos e os alimentos antes de consumi-los.",
            "Comer frutas colhidas diretamente do chão sem lavar.",
            "Substituir o consumo de água por refrigerantes de frutas."
        ],
        correta: 1
    },
    {
        pergunta: "O que é a Coleta Seletiva?",
        opcoes: [
            "O recolhimento de qualquer lixo misturado uma vez por mês.",
            "A separação dos resíduos conforme sua composição (plástico, papel, vidro, metal, orgânico).",
            "A escolha aleatória de bairros que receberão limpeza pública.",
            "O ato de jogar resíduos em rios e terrenos baldios."
        ],
        correta: 1
    },
    {
        pergunta: "Qual fonte de energia é considerada limpa e renovável?",
        opcoes: [
            "Carvão mineral.",
            "Petróleo (Óleo Diesel).",
            "Energia Solar.",
            "Gás natural."
        ],
        correta: 2
    }
];

let indicePerguntaAtual = 0;
let pontuacao = 0;

// Elementos das Telas
const telaStart = document.getElementById("start-screen");
const telaQuiz = document.getElementById("quiz-screen");
const telaResultado = document.getElementById("result-screen");

// Elementos do Jogo
const elementoPergunta = document.getElementById("question");
const elementoOpcoes = document.getElementById("options");
const botaoProximo = document.getElementById("next-btn");
const elementoPontuacao = document.getElementById("score");

// --- CONTROLO DE TELAS ---

function iniciarJogo() {
    telaStart.classList.add("hide");
    telaResultado.classList.add("hide");
    telaQuiz.classList.remove("hide");
   
    indicePerguntaAtual = 0;
    pontuacao = 0;
    mostrarPergunta();
}

function mostrarPergunta() {
    resetarEstado();
    let perguntaAtual = perguntas[indicePerguntaAtual];
    elementoPergunta.innerText = perguntaAtual.pergunta;

    perguntaAtual.opcoes.forEach((opcao, index) => {
        const botao = document.createElement("button");
        botao.innerText = opcao;
        botao.classList.add("option-btn");
        botao.style.fontFamily = "inherit"; 
        botao.addEventListener("click", () => selecionarResposta(index, botao));
        elementoOpcoes.appendChild(botao);
    });
}

function resetarEstado() {
    botaoProximo.classList.add("hide");
    elementoOpcoes.innerHTML = "";
}

function selecionarResposta(indiceSelecionado, botaoClicado) {
    const perguntaAtual = perguntas[indicePerguntaAtual];
    const botoes = elementoOpcoes.querySelectorAll(".option-btn");

    botoes.forEach(btn => btn.disabled = true);

    // Ajuste de contraste para o feedback visual de acerto/erro
    const isHighContrast = document.body.classList.contains("high-contrast");
    const corAcerto = isHighContrast ? "#27ae60" : "#2ecc71";
    const corErro = isHighContrast ? "#c0392b" : "#e74c3c";
    const corTexto = "#ffffff";

    if (indiceSelecionado === perguntaAtual.correta) {
        botaoClicado.style.backgroundColor = corAcerto;
        botaoClicado.style.color = corTexto;
        botaoClicado.style.borderColor = corAcerto;
        pontuacao++;
    } else {
        botaoClicado.style.backgroundColor = corErro;
        botaoClicado.style.color = corTexto;
        botaoClicado.style.borderColor = corErro;
        
        // Destaca a resposta certa para aprendizado
        botoes[perguntaAtual.correta].style.backgroundColor = corAcerto;
        botoes[perguntaAtual.correta].style.color = corTexto;
        botoes[perguntaAtual.correta].style.borderColor = corAcerto;
    }

    botaoProximo.classList.remove("hide");
}

function proximaPergunta() {
    indicePerguntaAtual++;
    if (indicePerguntaAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    telaQuiz.classList.add("hide");
    telaResultado.classList.remove("hide");
    elementoPontuacao.innerText = `Acertou em ${pontuacao} de ${perguntas.length} perguntas!`;
}

function voltarParaInicio() {
    telaResultado.classList.add("hide");
    telaStart.classList.remove("hide");
}

// --- SISTEMA DE ACESSIBILIDADE GLOBAL ---
let tamanhoBasePixels = 16; 

function alterarFonte(direcao) {
    tamanhoBasePixels += direcao * 2;
   
    if (tamanhoBasePixels < 12) tamanhoBasePixels = 12;
    if (tamanhoBasePixels > 26) tamanhoBasePixels = 26;
   
    document.documentElement.style.fontSize = tamanhoBasePixels + "px";
}

function alternarContraste() {
    document.body.classList.toggle("high-contrast");
}
