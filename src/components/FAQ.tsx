
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/faqs";

const FAQ = () => {
  const whatsappLink = "https://wa.me/message/LIZKZRGRXQFNF1";

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container-width section-padding">
        <div className="text-center mb-20 animate-on-scroll">
          <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4" />
            Perguntas Frequentes
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-gray-800">Tire Todas as</span>{" "}
            <span className="block gradient-text">Suas Dúvidas</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Compilamos as principais dúvidas dos psicólogos sobre contabilidade e nossos serviços.
            <span className="block mt-2 text-gray-700 font-medium">
              Não encontrou sua pergunta? Fale conosco!
            </span>
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="shadow-xl border-gray-200 animate-on-scroll">
            <CardContent className="p-8">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="border border-gray-200 rounded-lg px-6 hover:shadow-md transition-all duration-300"
                  >
                    <AccordionTrigger className="text-left py-6 hover:no-underline">
                      <span className="font-semibold text-gray-800 pr-4">
                        {faq.question}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent forceMount className="pb-6 pt-2">
                      <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                        {faq.answer}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-16 animate-on-scroll">
          <div className="bg-gradient-to-r from-primary-50 to-gray-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <MessageCircle className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Ainda tem dúvidas?
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Nossa equipe está pronta para esclarecer qualquer questão específica sobre seu caso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild
                variant="outline" 
                className="border-primary-300 text-primary-700 hover:bg-primary-50 px-6 py-3 font-semibold"
              >
                <a href="mailto:contato@contabilizapsi.com.br">
                  Enviar Pergunta por E-mail
                </a>
              </Button>
              <Button 
                asChild
                className="bg-gradient-primary hover:shadow-lg hover:shadow-primary-500/25 px-6 py-3 font-semibold"
              >
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  Conversar no WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
