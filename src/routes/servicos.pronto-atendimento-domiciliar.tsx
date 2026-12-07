import { createFileRoute } from "@tanstack/react-router";
import { MedicusPage, pageHead } from "@/components/medicus-page";
import heroBannerSrc from "@/assets/banner1.jpg";

export const Route = createFileRoute("/servicos/pronto-atendimento-domiciliar")({
  head: () =>
    pageHead(
      "Pronto Atendimento a Domicílio",
      "Cuidados médicos sem a necessidade de deslocamento, proporcionando conforto e agilidade.",
      "/servicos/pronto-atendimento-domiciliar",
    ),
  component: () => (
    <MedicusPage
      title="Pronto Atendimento a Domicílio"
      description="Cuidados médicos sem a necessidade de deslocamento, proporcionando conforto e agilidade."
      image={heroBannerSrc}
      objectPosition="object-[28%_18%]"
      highlights={[
        "Avaliação médica no conforto da sua residência com rapidez e segurança",
        "Evita exposição e filas em prontos-socorros para quadros elegíveis",
        "Equipe preparada com equipamentos e protocolos clínicos atualizados",
      ]}
    />
  ),
});
