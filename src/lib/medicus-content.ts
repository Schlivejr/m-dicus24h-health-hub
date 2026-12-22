import {
  ShieldCheck,
  Cross,
  CalendarDays,
  FlaskConical,
  Dumbbell,
  House,
  Ambulance,
  MonitorSmartphone,
  Stethoscope,
  HeartHandshake,
  Syringe,
} from "lucide-react";
import ambulanceSrc from "@/assets/ambulancia.jpg";
import protectedSrc from "@/assets/area-protegida.jpg";
import careSrc from "@/assets/assistencia-domiciliar.jpg";
import clinicaMedicaSrc from "@/assets/clinica-medica.jpg";
import enfermagemDomiciliarSrc from "@/assets/enfermagem-domiciliar.jpg";
import examsSrc from "@/assets/exames-domicilio.jpg";
import fisioterapiaDomiciliarSrc from "@/assets/fisioterapia-domiciliar.jpg";
import heroBannerSrc from "@/assets/banner1.jpg";
import telemedicinaSrc from "@/assets/Telemedicina.jpg";

export const whatsapp = "https://wa.me/5583991022983";
export const portal = "https://portal.medicus24h.com.br/";

export const services = [
  [
    ShieldCheck,
    "Área Protegida",
    "Proteção e atendimento médico para empresas, instituições, condomínios e diferentes ambientes.",
    "/servicos/area-protegida",
    protectedSrc,
    "object-[40%_22%]",
  ],
  [
    Stethoscope,
    "Clínica Médica",
    "Consultas médicas, avaliação clínica completa e acompanhamento contínuo com equipe qualificada.",
    "/servicos/clinica-medica",
    clinicaMedicaSrc,
    "object-[45%_22%]",
  ],
  [
    House,
    "Pronto Atendimento a Domicílio",
    "Cuidados médicos sem a necessidade de deslocamento, proporcionando conforto e agilidade.",
    "/servicos/pronto-atendimento-domiciliar",
    heroBannerSrc,
    "object-[28%_18%]",
  ],
  [
    HeartHandshake,
    "Cuidadores de Pacientes",
    "Acompanhamento dedicado para idosos e pacientes em recuperação, com suporte seguro nas rotinas diárias.",
    "/servicos/cuidadores-de-pacientes",
    careSrc,
    "object-[55%_16%]",
  ],
  [
    Syringe,
    "Enfermagem Domiciliar",
    "Procedimentos e cuidados técnicos de enfermagem no conforto do lar, com rigor clínico.",
    "/servicos/enfermagem-domiciliar",
    enfermagemDomiciliarSrc,
    "object-[52%_35%]",
  ],
  [
    Dumbbell,
    "Fisioterapia em Domicílio e Hospitais",
    "Atendimento fisioterapêutico especializado para reabilitação motora e respiratória em casa ou em hospitais.",
    "/servicos/fisioterapia-domiciliar",
    fisioterapiaDomiciliarSrc,
    "object-[50%_48%]",
  ],
  [
    Ambulance,
    "Remoção Médica",
    "Transferência segura de pacientes com equipe preparada e estrutura adequada.",
    "/servicos/remocao-medica",
    ambulanceSrc,
    "object-[52%_48%]",
  ],
  [
    MonitorSmartphone,
    "Telemedicina",
    "Atendimento médico remoto com praticidade e segurança.",
    "/telemedicina",
    telemedicinaSrc,
    "object-[52%_28%]",
  ],
  [
    FlaskConical,
    "Exames a Domicílio",
    "Realização de exames com praticidade, conforto e comodidade no local escolhido.",
    "/servicos/exames-domicilio",
    examsSrc,
    "object-[50%_20%]",
  ],
  [
    CalendarDays,
    "Cobertura de Eventos Médicos",
    "Suporte e atendimento médico para eventos com segurança e estrutura profissional.",
    "/servicos/cobertura-de-eventos",
    ambulanceSrc,
    "object-[52%_48%]",
  ],
  [
    Cross,
    "Cartão de Benefícios",
    "Uma alternativa prática para ampliar o acesso a consultas, exames e serviços de saúde.",
    "/servicos/cartao-de-beneficios",
    careSrc,
    "object-[55%_16%]",
  ],
] as const;

// Replace null with verified numbers only. Numeric values animate on entry.
export const statistics: { label: string; value: number | null }[] = [
  { label: "atendimentos", value: null },
  { label: "profissionais", value: null },
  { label: "empresas atendidas", value: null },
  { label: "anos de experiência", value: null },
];
export const testimonials = [1, 2, 3].map((id) => ({
  id,
  quote: "[INSERIR DEPOIMENTO REAL]",
  name: "[INSERIR NOME]",
  role: "[INSERIR EMPRESA/CARGO]",
}));
