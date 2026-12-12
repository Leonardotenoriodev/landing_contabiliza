import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Privacidade = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="pt-32 pb-16 bg-gradient-to-br from-primary-50 to-white">
          <div className="container-width section-padding">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl font-bold mb-6">
                <span className="text-gray-800">Política de</span>{" "}
                <span className="block gradient-text">Privacidade</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Como a Contabiliza.PSI coleta, utiliza e protege os seus dados pessoais em conformidade com a LGPD (Lei nº 13.709/2018).
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container-width section-padding">
            <div className="max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  1. Controlador dos dados
                </h2>
                <p>
                  O tratamento de dados pessoais realizado por meio deste site é de responsabilidade da <strong>Contabiliza.PSI</strong>, CNPJ 65.538.417/0001-58, localizada na Av. Ana Costa, 61, CXPST 1220, Gonzaga, Santos-SP, sob responsabilidade de Leonardo Tenório Pereira (CRC-SP 351015/O-8).
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  2. Quais dados coletamos e para que usamos
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Formulário de contato (/contato):</strong> coletamos nome completo, WhatsApp, e-mail, situação atual e mensagem (opcional) exclusivamente para responder ao seu pedido de atendimento ou orçamento.
                  </li>
                  <li>
                    <strong>Newsletter:</strong> coletamos apenas o seu endereço de e-mail para enviar dicas sobre gestão financeira e atualizações de legislação voltadas a psicólogos.
                  </li>
                  <li>
                    <strong>Atendimento por WhatsApp:</strong> ao clicar nos links de WhatsApp do site, você é direcionado para a plataforma do WhatsApp para conversar diretamente com nossa equipe.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  3. Serviços de terceiros utilizados
                </h2>
                <p className="mb-3">
                  Para o funcionamento técnico do site e do atendimento, os dados podem trafegar ou ser armazenados nos seguintes provedores:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Web3Forms:</strong> recebe e encaminha as mensagens enviadas pelo formulário de contato.
                  </li>
                  <li>
                    <strong>Supabase:</strong> armazena o endereço de e-mail cadastrado no formulário de newsletter.
                  </li>
                  <li>
                    <strong>Hostinger:</strong> serviço de hospedagem que disponibiliza as páginas do site.
                  </li>
                  <li>
                    <strong>WhatsApp:</strong> canal externo utilizado para atendimento direto quando iniciado por você.
                  </li>
                </ul>
                <p className="mt-3">
                  Este site não utiliza ferramentas de rastreamento publicitário de terceiros e não comercializa dados pessoais.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  4. Armazenamento e segurança
                </h2>
                <p>
                  Os dados informados nos formulários são mantidos apenas pelo tempo necessário para cumprir a finalidade do contato, o envio da newsletter ou obrigações legais aplicáveis, adotando medidas técnicas razoáveis de proteção.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  5. Direitos do titular (LGPD)
                </h2>
                <p className="mb-3">
                  Você pode solicitar, a qualquer momento:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Confirmação da existência de tratamento e acesso aos seus dados pessoais;</li>
                  <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
                  <li>Eliminação dos dados tratados com base no consentimento, incluindo cancelamento da inscrição na newsletter;</li>
                  <li>Revogação do consentimento e informações sobre eventual compartilhamento.</li>
                </ul>
                <p className="mt-4">
                  Para exercer seus direitos ou tirar dúvidas sobre privacidade, envie um e-mail para{" "}
                  <a
                    href="mailto:contato@contabilizapsi.com.br"
                    className="text-primary-700 hover:underline font-medium"
                  >
                    contato@contabilizapsi.com.br
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Privacidade;
