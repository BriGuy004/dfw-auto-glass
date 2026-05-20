import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/es/terms")({
  component: TermsPage,
  head: () =>
    buildSeo({
      title: "Términos y Condiciones",
      description: `Términos y condiciones de Dallas Windshield and Auto Glass Pros — Servicio de generación de prospectos operado por ${siteConfig.legalEntity} en Dallas-Fort Worth.`,
      canonical: "/es/terms",
    }),
});

function TermsPage() {
  return (
    <main className="bg-background">
      <section className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">Términos y Condiciones</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          <strong>Última actualización: 19 de mayo de 2026</strong>
        </p>

        <p className="mt-6 text-base leading-7">
          Lea estos términos y condiciones con atención antes de utilizar Nuestro Servicio.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Interpretación y Definiciones
        </h2>

        <h3 className="mt-8 text-xl font-semibold">Interpretación</h3>
        <p className="mt-4 text-base leading-7">
          Las palabras cuya letra inicial aparece en mayúscula tienen el significado definido en las siguientes condiciones. Las definiciones siguientes tendrán el mismo significado, indistintamente de si aparecen en singular o en plural.
        </p>

        <h3 className="mt-8 text-xl font-semibold">Definiciones</h3>
        <p className="mt-4 text-base leading-7">
          Para los efectos de estos Términos y Condiciones:
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-7">
          <li>
            <strong>Afiliada</strong> se refiere a una entidad que controla, es controlada por o está bajo control común con una parte, donde "control" significa la propiedad del 50% o más de las acciones, participación accionaria u otros valores con derecho a voto para elegir directores o personal directivo.
          </li>
          <li>
            <strong>País</strong> hace referencia a: Texas, Estados Unidos.
          </li>
          <li>
            <strong>Empresa</strong> (referida como "la Empresa", "Nosotros", "Nos" o "Nuestro/a" en este Acuerdo) hace referencia a {siteConfig.legalEntity}.
          </li>
          <li>
            <strong>Dispositivo</strong> se refiere a cualquier aparato que pueda acceder al Servicio, como una computadora, un celular o una tableta digital.
          </li>
          <li>
            <strong>Servicio</strong> se refiere al Sitio Web, el cual es un servicio de generación de prospectos que conecta a consumidores con proveedores locales de servicios de vidrio automotriz en el área de Dallas-Fort Worth.
          </li>
          <li>
            <strong>Proveedor de Vidrio Automotriz</strong> se refiere a un taller de vidrio automotriz independiente, de terceros, con quien compartimos Su información de contacto para que pueda ofrecerle una cotización o atender Su necesidad de vidrio automotriz.
          </li>
          <li>
            <strong>Términos y Condiciones</strong> (también denominados "Términos") son los presentes Términos y Condiciones, que constituyen el acuerdo íntegro entre Usted y la Empresa respecto al uso del Servicio.
          </li>
          <li>
            <strong>Sitio Web</strong> se refiere a Dallas Windshield and Auto Glass Pros, accesible desde{" "}
            <a
              href="https://windshieldprosdallas.com"
              className="text-primary underline hover:text-primary/80"
            >
              https://windshieldprosdallas.com
            </a>
          </li>
          <li>
            <strong>Usted</strong> se refiere a la persona que accede al Servicio o lo utiliza, o a la empresa u otra entidad legal en cuyo nombre dicha persona acceda al Servicio o lo utilice, según corresponda.
          </li>
        </ul>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Reconocimiento</h2>
        <p className="mt-4 text-base leading-7">
          Estos son los Términos y Condiciones que rigen el uso del Servicio y el acuerdo entre Usted y la Empresa. Estos Términos y Condiciones establecen los derechos y obligaciones de todos los usuarios respecto al uso del Servicio.
        </p>
        <p className="mt-4 text-base leading-7">
          Su acceso y uso del Servicio queda condicionado a Su aceptación y cumplimiento de estos Términos y Condiciones. Estos Términos aplican a todos los visitantes, usuarios y demás personas que accedan al Servicio o lo utilicen.
        </p>
        <p className="mt-4 text-base leading-7">
          Al acceder al Servicio o utilizarlo, Usted acepta quedar obligado por estos Términos y Condiciones. Si Usted no está de acuerdo con alguna parte de estos Términos, no podrá acceder al Servicio.
        </p>
        <p className="mt-4 text-base leading-7">
          Usted declara ser mayor de 18 años. La Empresa no permite el uso del Servicio a personas menores de 18 años.
        </p>
        <p className="mt-4 text-base leading-7">
          Su acceso y uso del Servicio también queda condicionado a Su aceptación y cumplimiento de la Política de Privacidad de la Empresa.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Descripción del Servicio</h2>
        <p className="mt-4 text-base leading-7">
          El Servicio es una plataforma de generación de prospectos que conecta a consumidores que buscan servicios de reparación o reemplazo de vidrio automotriz con Proveedores de Vidrio Automotriz independientes, de terceros, en el área de Dallas-Fort Worth. El Servicio se presta sin costo para los consumidores.
        </p>
        <p className="mt-4 text-base leading-7">
          {siteConfig.legalEntity} no presta servicios de vidrio automotriz, no emplea técnicos, no fabrica ni suministra productos de vidrio automotriz, ni garantiza el resultado de ningún servicio. Cualquier contrato por servicios de vidrio automotriz es exclusivamente entre Usted y el Proveedor de Vidrio Automotriz que Usted elija contratar.
        </p>
        <p className="mt-4 text-base leading-7">
          {siteConfig.legalEntity} no es parte de ningún acuerdo que Usted celebre con un Proveedor de Vidrio Automotriz y no es responsable del desempeño, los precios, la programación, la calidad ni la garantía de los servicios prestados por cualquier Proveedor. Los precios, la programación y la disponibilidad del servicio son determinados exclusivamente por el Proveedor.
        </p>
        <p className="mt-4 text-base leading-7">
          No otorgamos ninguna garantía respecto a las calificaciones, licencias, seguros ni la calidad de trabajo de ningún Proveedor de Vidrio Automotriz. Le recomendamos verificar las credenciales de cualquier Proveedor antes de contratar sus servicios.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Envío de Prospectos y Comunicaciones
        </h2>
        <p className="mt-4 text-base leading-7">
          Al enviar Su información mediante Nuestro formulario de solicitud de cotización o al llamarnos, Usted autoriza a {siteConfig.legalEntity} a compartir Su información de contacto con uno o más Proveedores de Vidrio Automotriz, y consiente recibir comunicaciones de {siteConfig.legalEntity} y de esos Proveedores por llamada telefónica, mensaje de texto (SMS) y correo electrónico relacionadas con Su solicitud.
        </p>
        <p className="mt-4 text-base leading-7">
          Consulte Nuestra Política de Privacidad para más detalles sobre la compartición de datos y Su derecho a darse de baja de las comunicaciones.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Enlaces a Otros Sitios Web</h2>
        <p className="mt-4 text-base leading-7">
          Nuestro Servicio puede contener enlaces a sitios o servicios web de terceros que no son propiedad ni están bajo el control de la Empresa.
        </p>
        <p className="mt-4 text-base leading-7">
          La Empresa no tiene control, ni asume responsabilidad alguna, sobre el contenido, las políticas de privacidad o las prácticas de sitios o servicios web de terceros. Usted reconoce y acepta además que la Empresa no será responsable, directa ni indirectamente, por ningún daño o pérdida causada o presuntamente causada por, o en relación con, el uso o la confianza puesta en cualquier contenido, bienes o servicios disponibles en o a través de dichos sitios o servicios.
        </p>
        <p className="mt-4 text-base leading-7">
          Le recomendamos enfáticamente leer los términos y condiciones y las políticas de privacidad de cualquier sitio o servicio de terceros que visite.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Terminación</h2>
        <p className="mt-4 text-base leading-7">
          Podemos terminar o suspender Su acceso de manera inmediata, sin aviso previo y sin responsabilidad alguna, por cualquier motivo, incluyendo, sin limitación, si Usted incumple estos Términos y Condiciones.
        </p>
        <p className="mt-4 text-base leading-7">
          Al producirse la terminación, Su derecho a usar el Servicio cesará de inmediato.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Limitación de Responsabilidad</h2>
        <p className="mt-4 text-base leading-7">
          No obstante los daños que Usted pudiera sufrir, la responsabilidad total de la Empresa y de cualquiera de sus proveedores conforme a cualquier disposición de estos Términos, y Su remedio exclusivo respecto a todo lo anterior, se limitará a $100 USD.
        </p>
        <p className="mt-4 text-base leading-7">
          En la máxima medida permitida por la ley aplicable, en ningún caso la Empresa ni sus proveedores serán responsables por daños especiales, incidentales, indirectos o consecuentes de ninguna clase (incluyendo, sin limitación, daños por pérdida de utilidades, pérdida de datos u otra información, interrupción del negocio, lesiones personales o pérdida de privacidad que surjan de o estén relacionados de cualquier forma con el uso o la imposibilidad de uso del Servicio, software de terceros o hardware de terceros utilizado con el Servicio, incluyendo, sin limitación, cualquier daño derivado de servicios prestados por algún Proveedor de Vidrio Automotriz), incluso si la Empresa o cualquier proveedor fue advertido de la posibilidad de tales daños y aun cuando el remedio falle en su propósito esencial.
        </p>
        <p className="mt-4 text-base leading-7">
          Algunos estados no permiten la exclusión de garantías implícitas ni la limitación de responsabilidad por daños incidentales o consecuentes, por lo que algunas de las limitaciones anteriores pueden no aplicar. En esos estados, la responsabilidad de cada parte se limitará a lo máximo permitido por la ley.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Descargo de Responsabilidad "TAL CUAL" y "SEGÚN DISPONIBILIDAD"
        </h2>
        <p className="mt-4 text-base leading-7">
          El Servicio se le proporciona "TAL CUAL" y "SEGÚN DISPONIBILIDAD", con todas sus fallas y defectos y sin garantía de ningún tipo. En la máxima medida permitida por la ley aplicable, la Empresa, por sí misma y en nombre de sus Afiliadas y de sus respectivos licenciantes y proveedores de servicio, rechaza expresamente toda garantía, ya sea expresa, implícita, estatutaria o de otro tipo, respecto al Servicio, incluyendo todas las garantías implícitas de comerciabilidad, idoneidad para un propósito particular, titularidad y no infracción, así como las garantías que pudieran surgir del curso de negociaciones, curso del desempeño, uso o práctica comercial.
        </p>
        <p className="mt-4 text-base leading-7">
          Sin limitar lo anterior, la Empresa no otorga garantía ni compromiso alguno, ni hace representación de ningún tipo, de que el Servicio cumpla con Sus requisitos, alcance los resultados pretendidos, sea compatible o funcione con cualquier otro software, aplicación, sistema o servicio, opere sin interrupciones, cumpla con estándares de desempeño o confiabilidad, esté libre de errores, o de que cualquier error o defecto pueda o vaya a corregirse.
        </p>
        <p className="mt-4 text-base leading-7">
          La Empresa no hace ninguna representación ni otorga garantía respecto a las calificaciones, licencias, seguros, calidad del trabajo, precios, programación o garantías ofrecidas por cualquier Proveedor de Vidrio Automotriz.
        </p>
        <p className="mt-4 text-base leading-7">
          Algunas jurisdicciones no permiten la exclusión de ciertos tipos de garantías ni limitaciones a los derechos estatutarios aplicables del consumidor, por lo que algunas o todas las exclusiones y limitaciones anteriores pueden no aplicarle a Usted.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Legislación Aplicable</h2>
        <p className="mt-4 text-base leading-7">
          Las leyes del Estado de Texas, Estados Unidos, excluyendo sus normas de conflicto de leyes, regirán estos Términos y Su uso del Servicio. Cualquier controversia que surja de o esté relacionada con estos Términos o el Servicio se someterá exclusivamente a los tribunales estatales o federales ubicados en el Condado de Dallas, Texas.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Resolución de Disputas</h2>
        <p className="mt-4 text-base leading-7">
          Si Usted tiene cualquier inquietud o disputa sobre el Servicio, acepta intentar primero resolverla de manera informal contactando a la Empresa.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Cumplimiento Legal en Estados Unidos
        </h2>
        <p className="mt-4 text-base leading-7">
          Usted declara y garantiza que (i) no se encuentra en un país sujeto a embargo del gobierno de Estados Unidos, o que haya sido designado por el gobierno de Estados Unidos como país "que apoya el terrorismo", y (ii) no aparece en ninguna lista del gobierno de Estados Unidos de partes prohibidas o restringidas.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Divisibilidad y Renuncia</h2>

        <h3 className="mt-8 text-xl font-semibold">Divisibilidad</h3>
        <p className="mt-4 text-base leading-7">
          Si alguna disposición de estos Términos se declara inejecutable o inválida, dicha disposición se modificará e interpretará de manera que cumpla con los objetivos perseguidos en la mayor medida posible conforme a la ley aplicable, y las disposiciones restantes continuarán plenamente vigentes.
        </p>

        <h3 className="mt-8 text-xl font-semibold">Renuncia</h3>
        <p className="mt-4 text-base leading-7">
          Salvo lo previsto en el presente, el no ejercer un derecho o no exigir el cumplimiento de una obligación conforme a estos Términos no afectará la facultad de una parte para ejercer ese derecho o exigir ese cumplimiento en cualquier momento posterior; ni la renuncia a un incumplimiento constituirá renuncia a cualquier incumplimiento posterior.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Interpretación de la Traducción</h2>
        <p className="mt-4 text-base leading-7">
          Estos Términos y Condiciones pueden haber sido traducidos si los pusimos a Su disposición en Nuestro Servicio. Usted acepta que el texto original en inglés prevalecerá en caso de disputa.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Cambios a estos Términos y Condiciones
        </h2>
        <p className="mt-4 text-base leading-7">
          Nos reservamos el derecho, a Nuestra entera discreción, de modificar o reemplazar estos Términos en cualquier momento. Si una modificación es sustancial, haremos esfuerzos razonables para dar al menos 30 días de aviso antes de que los nuevos términos entren en vigor. Lo que constituye un cambio sustancial será determinado a Nuestra entera discreción.
        </p>
        <p className="mt-4 text-base leading-7">
          Al continuar accediendo al Servicio o utilizándolo después de que esas modificaciones entren en vigor, Usted acepta quedar obligado por los términos revisados. Si Usted no está de acuerdo con los nuevos términos, en todo o en parte, deje de usar el sitio web y el Servicio.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Contáctenos</h2>
        <p className="mt-4 text-base leading-7">
          Si tiene cualquier pregunta sobre estos Términos y Condiciones, puede escribirnos a:{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-primary underline hover:text-primary/80"
          >
            {siteConfig.email}
          </a>
        </p>
      </section>
    </main>
  );
}
