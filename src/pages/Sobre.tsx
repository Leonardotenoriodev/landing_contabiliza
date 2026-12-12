import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Building2, UserCheck, MessageCircle } from "lucide-react";

const Sobre = () => {
  const whatsappLink = "https://wa.me/message/LIZKZRGRXQFNF1";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-32 pb-16 bg-gradient-to-br from-primary-50 to-white">
          <div className="container-width section-padding">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                <span className="text-gray-800">Sobre a</span>{" "}
                <span className="block gradient-text">Contabiliza.PSI</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                A Contabiliza.PSI nasceu de um propósito claro: oferecer uma contabilidade que realmente entende a rotina e os desafios dos psicólogos. Minha experiência na área da saúde me permite criar soluções que vão além dos números, trazendo paz de espírito para que você possa focar no que mais importa: seus pacientes.
              </p>
            </div>
          </div>
        </section>

        {/* Fundador e Dados */}
        <section className="py-16 bg-white">
          <div className="container-width section-padding">
            <div className="max-w-4xl mx-auto space-y-8">
              <Card className="border-gray-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl sm:text-3xl font-bold text-gray-800">
                    Um Contador Especialista ao seu Lado
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Olá, eu sou Leonardo, fundador da Contabiliza.PSI. Com 6 anos de experiência e especialização na área da saúde, minha missão é desmistificar a contabilidade para psicólogos. Conte comigo para uma parceria transparente e focada no crescimento do seu consultório.
                  </p>
                  <p className="font-semibold text-primary-700">
                    Leonardo Tenório Pereira, CRC-SP 351015/O-8, Contador e Fundador
                  </p>
                </CardContent>
              </Card>

              <Card className="border-gray-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-800">
                    Dados da Empresa
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-700">
                  <div className="flex items-start gap-3">
                    <UserCheck className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Responsável Técnico</p>
                      <p>Leonardo Tenório Pereira — Contador e Fundador (CRC-SP 351015/O-8)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">CNPJ</p>
                      <p>65.538.417/0001-58</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Endereço</p>
                      <p>Av. Ana Costa, 61, CXPST 1220, Gonzaga, Santos-SP</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">E-mail</p>
                      <a
                        href="mailto:contato@contabilizapsi.com.br"
                        className="text-primary-700 hover:underline"
                      >
                        contato@contabilizapsi.com.br
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Telefone</p>
                      <a
                        href="tel:+5513997491518"
                        className="text-primary-700 hover:underline"
                      >
                        (13) 99749-1518
                      </a>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row gap-4">
                    <Button asChild className="bg-gradient-primary text-white font-semibold">
                      <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Falar no WhatsApp
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="border-primary-300 text-primary-700 hover:bg-primary-50 font-semibold">
                      <Link to="/contato">Ir para Contato</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Sobre;
