import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Termos = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="pt-32 pb-16 bg-gradient-to-br from-primary-50 to-white">
          <div className="container-width section-padding">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl font-bold mb-6">
                <span className="text-gray-800">Termos de</span>{" "}
                <span className="block gradient-text">Uso</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Condições gerais para navegação no site e contratação dos serviços contábeis da Contabiliza.PSI.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container-width section-padding">
            <div className="max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  1. Identificação
                </h2>
                <p>
                  Este site é mantido pela <strong>Contabiliza.PSI</strong>, inscrita no CNPJ sob o nº 65.538.417/0001-58, com endereço na Av. Ana Costa, 61, CXPST 1220, Gonzaga, Santos-SP, sob responsabilidade técnica de Leonardo Tenório Pereira, Contador e Fundador (CRC-SP 351015/O-8).
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  2. Contratação dos serviços
                </h2>
                <p className="mb-3">
                  As informações, planos e valores divulgados neste site têm caráter informativo e não configuram contratação automática.
                </p>
                <p>
                  A contratação dos serviços contábeis é realizada separadamente, após conversa prévia de atendimento (via site, WhatsApp ou e-mail) para entender a sua necessidade, confirmar o plano mais adequado e formalizar o contrato e o processo de onboarding.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  3. Pagamento
                </h2>
                <p>
                  Após a contratação, a fatura mensal é enviada por e-mail ou WhatsApp, com opção de pagamento por <strong>boleto bancário</strong> ou <strong>PIX</strong>.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  4. Fidelidade e cancelamento
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Sem fidelidade:</strong> os planos da Contabiliza.PSI não exigem permanência mínima.
                  </li>
                  <li>
                    <strong>Cancelamento:</strong> pode ser solicitado a qualquer momento, mediante aviso prévio de <strong>30 dias de antecedência</strong>.
                  </li>
                  <li>
                    <strong>Transição organizada:</strong> no encerramento, toda a sua documentação contábil é entregue organizada para facilitar a continuidade com outro escritório, se desejar.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  5. Uso do site e alterações
                </h2>
                <p>
                  O conteúdo publicado neste site tem objetivo informativo para psicólogos autônomos e clínicas. A Contabiliza.PSI pode atualizar estes Termos de Uso sempre que necessário para refletir mudanças operacionais ou legais.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  6. Contato
                </h2>
                <p>
                  Em caso de dúvidas sobre estes Termos de Uso, fale conosco pelo e-mail{" "}
                  <a
                    href="mailto:contato@contabilizapsi.com.br"
                    className="text-primary-700 hover:underline font-medium"
                  >
                    contato@contabilizapsi.com.br
                  </a>{" "}
                  ou pelo telefone{" "}
                  <a
                    href="tel:+5513997491518"
                    className="text-primary-700 hover:underline font-medium"
                  >
                    (13) 99749-1518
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

export default Termos;
