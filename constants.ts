import { NavItem, Persona, FAQItem, Testimonial } from './types';

// Based on the PDF analysis
export const BRAND_NAME = "Art's Jóias";
export const OWNER_NAME = "Thiago";
export const LOCATION = "Assis Chateaubriand";
export const ADDRESS = "Avenida Tupassi, nº 2564, Centro";
export const WHATSAPP_NUMBER = "5544998567012";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#home' },
  { label: 'Coleções', href: '#collections' },
  { label: 'Sobre Nós', href: '#about' },
  { label: 'Dúvidas', href: '#faq' },
  { label: 'Contato', href: '#contact' },
];

export const PERSONAS: Persona[] = [
  {
    id: 'couples',
    title: 'Casais Apaixonados',
    description: 'Para quem quer eternizar o amor. Do namoro ao casamento, temos a aliança perfeita para selar sua união.',
    image: 'https://picsum.photos/id/433/600/800', // Placeholder for couple/rings
    items: ['Alianças de Compromisso', 'Noivado', 'Casamento', 'Ouro 18k e Prata']
  },
  {
    id: 'graduates',
    title: 'O Conquistador',
    description: 'Símbolos de uma grande vitória. Anéis de formatura que representam todo o esforço e sucesso da sua jornada.',
    image: 'https://picsum.photos/id/250/600/800', // Placeholder for success/writing
    items: ['Anéis de Formatura', 'Pedras Naturais', 'Modelos Clássicos', 'Design Moderno']
  },
  {
    id: 'men',
    title: 'O Homem Vaidoso',
    description: 'Elegância e presença. Acessórios masculinos robustos que transmitem confiança e estilo.',
    image: 'https://picsum.photos/id/1059/600/800', // Placeholder for luxury/men
    items: ['Correntes Grossas', 'Relógios', 'Pulseiras', 'Ouro e Prata']
  }
];

export const EDUCATIONAL_FAQ: FAQItem[] = [
  {
    question: "Qual a diferença entre Ouro 18k e 10k?",
    answer: "O Ouro 18k possui 75% de ouro puro e 25% de ligas metálicas, garantindo mais valor, brilho e durabilidade. Já o Ouro 10k possui 41,6% de ouro puro. Na Art's Jóias, priorizamos a qualidade para que sua joia dure para sempre."
  },
  {
    question: "Como descobrir o tamanho do anel sem ela saber?",
    answer: "Existem táticas discretas! Você pode pegar um anel que ela já usa no dedo anelar e trazer para medirmos, ou usar um barbante enquanto ela dorme (com muito cuidado!). Nossa equipe é especialista em ajudar nessas missões secretas."
  },
  {
    question: "Como limpar minha corrente de prata em casa?",
    answer: "Para limpeza leve, água morna e sabão neutro com uma escova macia funcionam bem. Evite produtos químicos agressivos. Para um polimento profissional e remoção de oxidação pesada, traga para o Thiago aqui na loja!"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Raphael Bernegossi",
    role: "Cliente",
    text: "O atendimento do Thiago é diferenciado. Ele não só vende, ele entende o que a gente precisa. Minha aliança de noivado ficou perfeita.",
    image: "https://picsum.photos/100/100?random=1"
  },
  {
    name: "Isabella Souza",
    role: "Formanda em Direito",
    text: "Amei meu anel de formatura! O detalhe da pedra é incrível e a entrega foi super emocionante com a caixinha de veludo.",
    image: "https://picsum.photos/100/100?random=2"
  },
  {
    name: "Maria Helena",
    role: "Cliente",
    text: "Confiança total. Levei minhas joias antigas para arrumar e voltaram parecendo novas. A transparência do serviço é nota 10.",
    image: "https://picsum.photos/100/100?random=3"
  }
];