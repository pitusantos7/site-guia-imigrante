// Sistema de geração de PDF com conteúdo personalizado
export interface PDFContent {
  userName: string;
  profile: string;
  score: number;
  date: string;
}

export function generatePDFContent(content: PDFContent): string {
  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Guia do Imigrante Desestressado - Plano Personalizado</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Arial', sans-serif;
      line-height: 1.6;
      color: #333;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 40px 20px;
    }
    
    .container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      padding: 60px;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    
    .header {
      text-align: center;
      border-bottom: 4px solid #667eea;
      padding-bottom: 30px;
      margin-bottom: 40px;
    }
    
    .header h1 {
      font-size: 36px;
      color: #667eea;
      margin-bottom: 10px;
    }
    
    .header p {
      font-size: 18px;
      color: #666;
    }
    
    .user-info {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      border-radius: 15px;
      margin-bottom: 40px;
    }
    
    .user-info h2 {
      font-size: 24px;
      margin-bottom: 15px;
    }
    
    .user-info p {
      font-size: 16px;
      margin: 8px 0;
    }
    
    .section {
      margin-bottom: 40px;
    }
    
    .section h2 {
      font-size: 28px;
      color: #667eea;
      margin-bottom: 20px;
      border-left: 5px solid #667eea;
      padding-left: 15px;
    }
    
    .section h3 {
      font-size: 22px;
      color: #764ba2;
      margin-top: 25px;
      margin-bottom: 15px;
    }
    
    .week {
      background: #f8f9fa;
      padding: 25px;
      border-radius: 12px;
      margin-bottom: 25px;
      border-left: 5px solid #667eea;
    }
    
    .week h3 {
      color: #667eea;
      font-size: 24px;
      margin-bottom: 15px;
    }
    
    .day {
      background: white;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 15px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .day h4 {
      color: #764ba2;
      font-size: 18px;
      margin-bottom: 10px;
    }
    
    .day p {
      color: #555;
      margin-bottom: 10px;
    }
    
    .tip {
      background: #fff3cd;
      border-left: 4px solid #ffc107;
      padding: 15px;
      margin-top: 10px;
      border-radius: 5px;
    }
    
    .tip strong {
      color: #856404;
    }
    
    .resources {
      background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
      padding: 30px;
      border-radius: 15px;
      margin-top: 40px;
    }
    
    .resources h2 {
      color: #2d3436;
      border: none;
      padding: 0;
    }
    
    .resource-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin-top: 20px;
    }
    
    .resource-card {
      background: white;
      padding: 20px;
      border-radius: 10px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    
    .resource-card h3 {
      color: #2d3436;
      font-size: 18px;
      margin-bottom: 12px;
    }
    
    .resource-card ul {
      list-style: none;
      padding-left: 0;
    }
    
    .resource-card li {
      padding: 5px 0;
      color: #555;
      font-size: 14px;
    }
    
    .resource-card li:before {
      content: "✓ ";
      color: #00b894;
      font-weight: bold;
      margin-right: 8px;
    }
    
    .footer {
      text-align: center;
      margin-top: 50px;
      padding-top: 30px;
      border-top: 2px solid #e0e0e0;
      color: #666;
    }
    
    .footer p {
      margin: 10px 0;
    }
    
    .highlight {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      border-radius: 15px;
      text-align: center;
      margin: 40px 0;
    }
    
    .highlight h2 {
      color: white;
      border: none;
      padding: 0;
      margin-bottom: 15px;
    }
    
    @media print {
      body {
        background: white;
        padding: 0;
      }
      
      .container {
        box-shadow: none;
        padding: 40px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🌟 Guia do Imigrante Desestressado</h1>
      <p>Seu Plano Personalizado de 30 Dias para uma Vida Sem Stress</p>
    </div>

    <div class="user-info">
      <h2>Informações Pessoais</h2>
      <p><strong>Nome:</strong> ${content.userName}</p>
      <p><strong>Perfil de Stress:</strong> ${content.profile}</p>
      <p><strong>Pontuação:</strong> ${content.score} pontos</p>
      <p><strong>Data de Início:</strong> ${content.date}</p>
    </div>

    <div class="highlight">
      <h2>🎉 Parabéns por Dar Este Passo!</h2>
      <p style="font-size: 18px; line-height: 1.8;">
        Você acaba de desbloquear o caminho para uma vida mais leve, equilibrada e sem stress. 
        Este guia foi criado especialmente para você, com carinho e dedicação. 
        Siga cada etapa com paciência e amor próprio. Você merece!
      </p>
    </div>

    <div class="section">
      <h2>📋 Como Usar Este Guia</h2>
      <p>Este plano de 30 dias foi desenvolvido para transformar sua relação com o stress de forma gradual e sustentável. Cada semana tem um foco específico:</p>
      <ul style="margin-left: 30px; margin-top: 15px;">
        <li style="margin: 10px 0;"><strong>Semana 1:</strong> Reconhecimento e Aceitação</li>
        <li style="margin: 10px 0;"><strong>Semana 2:</strong> Construindo Rotinas Saudáveis</li>
        <li style="margin: 10px 0;"><strong>Semana 3:</strong> Aprofundando o Autocuidado</li>
        <li style="margin: 10px 0;"><strong>Semana 4:</strong> Consolidação e Celebração</li>
      </ul>
    </div>

    <div class="week">
      <h3>📅 Semana 1: Reconhecimento e Aceitação (Dias 1-7)</h3>
      
      <div class="day">
        <h4>Dia 1-2: Identifique Seus Gatilhos</h4>
        <p>Pegue um caderno e anote todas as situações que te causam stress durante o dia. Seja honesto(a) consigo mesmo(a). Não julgue, apenas observe.</p>
        <div class="tip">
          <strong>💡 Dica Prática:</strong> Configure 3 alarmes no celular (manhã, tarde, noite) para lembrar de anotar como você está se sentindo.
        </div>
      </div>

      <div class="day">
        <h4>Dia 3-4: Pratique a Autocompaixão</h4>
        <p>Você está fazendo o melhor que pode. Repita isso todos os dias ao acordar: "Eu estou fazendo o meu melhor e isso é suficiente."</p>
        <div class="tip">
          <strong>❤️ Exercício:</strong> Escreva uma carta para você mesmo(a) como se estivesse falando com seu melhor amigo(a). Seja gentil e encorajador(a).
        </div>
      </div>

      <div class="day">
        <h4>Dia 5-7: Estabeleça Limites Saudáveis</h4>
        <p>Aprenda a dizer "não" sem culpa. Você não precisa estar disponível 24/7 para todo mundo. Seu tempo é precioso.</p>
        <div class="tip">
          <strong>🎯 Ação Imediata:</strong> Escolha 1 compromisso que você pode recusar esta semana. Pratique dizer "não" de forma educada mas firme.
        </div>
      </div>
    </div>

    <div class="week">
      <h3>📅 Semana 2: Construindo Rotinas Saudáveis (Dias 8-14)</h3>
      
      <div class="day">
        <h4>Dia 8-10: Crie Sua Rotina Matinal</h4>
        <p>Comece o dia com intenção. Acorde 15 minutos mais cedo para ter um momento só seu antes do caos começar.</p>
        <div class="tip">
          <strong>☀️ Rotina Sugerida:</strong>
          <ul style="margin-left: 20px; margin-top: 8px;">
            <li>5 min: Respiração profunda ou meditação</li>
            <li>5 min: Alongamento suave</li>
            <li>5 min: Café/chá em silêncio (sem celular!)</li>
          </ul>
        </div>
      </div>

      <div class="day">
        <h4>Dia 11-12: Conecte-se com Pessoas Queridas</h4>
        <p>Ligue para alguém que você ama. Não mande mensagem, LIGUE. A voz humana tem um poder incrível de nos acalmar.</p>
        <div class="tip">
          <strong>💬 Sugestão:</strong> Marque um café virtual ou presencial com alguém que te faz rir. Rir é remédio!
        </div>
      </div>

      <div class="day">
        <h4>Dia 13-14: Movimento é Vida</h4>
        <p>Você não precisa ir à academia. Uma caminhada de 20 minutos já faz maravilhas. Mexa seu corpo, libere endorfina.</p>
        <div class="tip">
          <strong>🚶 Ideias Simples:</strong>
          <ul style="margin-left: 20px; margin-top: 8px;">
            <li>Caminhe até a padaria em vez de ir de carro</li>
            <li>Dance enquanto limpa a casa</li>
            <li>Suba escadas em vez de usar o elevador</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="week">
      <h3>📅 Semana 3: Aprofundando o Autocuidado (Dias 15-21)</h3>
      
      <div class="day">
        <h4>Dia 15-17: Gratidão Diária</h4>
        <p>Antes de dormir, escreva 3 coisas pelas quais você é grato(a) hoje. Podem ser coisas simples: um café gostoso, um sorriso, o sol.</p>
        <div class="tip">
          <strong>✨ Benefício:</strong> A gratidão reprograma seu cérebro para focar no positivo, reduzindo ansiedade e stress.
        </div>
      </div>

      <div class="day">
        <h4>Dia 18-19: Detox Digital</h4>
        <p>Desligue notificações não essenciais. Estabeleça horários sem celular (ex: 1h antes de dormir).</p>
        <div class="tip">
          <strong>📵 Desafio:</strong> Passe um dia inteiro sem redes sociais. Use esse tempo para ler, cozinhar ou simplesmente não fazer nada.
        </div>
      </div>

      <div class="day">
        <h4>Dia 20-21: Faça Algo Que Você Ama</h4>
        <p>Quando foi a última vez que você fez algo só porque te dá prazer? Pinte, cozinhe, cante, escreva. Reconecte-se com sua essência.</p>
        <div class="tip">
          <strong>🎨 Inspiração:</strong> Não precisa ser perfeito. O objetivo é se divertir e relaxar, não criar uma obra-prima.
        </div>
      </div>
    </div>

    <div class="week">
      <h3>📅 Semana 4: Consolidação e Celebração (Dias 22-30)</h3>
      
      <div class="day">
        <h4>Dia 22-25: Revise Seu Progresso</h4>
        <p>Olhe para trás e veja o quanto você evoluiu. Compare como você se sentia no Dia 1 com como se sente agora.</p>
        <div class="tip">
          <strong>📊 Reflexão:</strong> Escreva 5 mudanças positivas que você notou em si mesmo(a). Celebre cada uma delas!
        </div>
      </div>

      <div class="day">
        <h4>Dia 26-28: Planeje o Futuro</h4>
        <p>Quais hábitos você quer manter? Crie um plano simples para os próximos 3 meses. Seja realista e gentil consigo.</p>
        <div class="tip">
          <strong>🗓️ Dica:</strong> Escolha 3 hábitos principais para continuar. Não tente fazer tudo de uma vez.
        </div>
      </div>

      <div class="day">
        <h4>Dia 29-30: Celebre Sua Jornada! 🎉</h4>
        <p>Você chegou ao fim dos 30 dias! Isso é INCRÍVEL! Faça algo especial para comemorar. Você merece!</p>
        <div class="tip">
          <strong>🎊 Ideias de Celebração:</strong>
          <ul style="margin-left: 20px; margin-top: 8px;">
            <li>Jantar no seu restaurante favorito</li>
            <li>Compre algo que você estava querendo</li>
            <li>Tire um dia só para você</li>
            <li>Compartilhe sua conquista com quem você ama</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="resources">
      <h2>🎁 Recursos Extras para Você</h2>
      <div class="resource-grid">
        <div class="resource-card">
          <h3>📱 Apps Recomendados</h3>
          <ul>
            <li>Headspace (meditação guiada)</li>
            <li>Calm (sons relaxantes)</li>
            <li>Forest (foco e produtividade)</li>
            <li>Daylio (diário de humor)</li>
          </ul>
        </div>

        <div class="resource-card">
          <h3>📚 Leituras Inspiradoras</h3>
          <ul>
            <li>"O Poder do Agora" - Eckhart Tolle</li>
            <li>"Mindfulness" - Mark Williams</li>
            <li>"A Coragem de Ser Imperfeito" - Brené Brown</li>
            <li>"Ansiedade" - Augusto Cury</li>
          </ul>
        </div>

        <div class="resource-card">
          <h3>🎧 Podcasts Úteis</h3>
          <ul>
            <li>Mamilos (saúde mental)</li>
            <li>Café com Freud</li>
            <li>Introvertendo</li>
            <li>Durma com Essa</li>
          </ul>
        </div>

        <div class="resource-card">
          <h3>🧘 Técnicas de Respiração</h3>
          <ul>
            <li>4-7-8: Inspire 4s, segure 7s, expire 8s</li>
            <li>Box Breathing: 4s cada fase</li>
            <li>Respiração Diafragmática</li>
            <li>Respiração Alternada (Nadi Shodhana)</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="highlight">
      <h2>💪 Você É Mais Forte Do Que Imagina</h2>
      <p style="font-size: 18px; line-height: 1.8;">
        Cada pequeno passo conta. Cada dia é uma nova oportunidade. 
        Você está fazendo um trabalho incrível. Continue assim!
      </p>
      <p style="margin-top: 20px; font-size: 16px;">
        Com carinho,<br>
        <strong>Equipe Guia do Imigrante Desestressado ❤️</strong>
      </p>
    </div>

    <div class="footer">
      <p><strong>Suporte:</strong> suporte@guiadoimigrante.com</p>
      <p>Respondemos em até 24 horas</p>
      <p style="margin-top: 20px; font-size: 12px; color: #999;">
        © ${new Date().getFullYear()} Guia do Imigrante Desestressado. Todos os direitos reservados.
      </p>
    </div>
  </div>
</body>
</html>
  `.trim();
}
