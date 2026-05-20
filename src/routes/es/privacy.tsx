import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/es/privacy")({
  component: PrivacyPage,
  head: () =>
    buildSeo({
      title: "Política de Privacidad",
      description:
        "Cómo Dallas Windshield and Auto Glass Pros recopila, utiliza y comparte Su información cuando Usted solicita una cotización de vidrio automotriz.",
      canonical: "/es/privacy",
    }),
});

function PrivacyPage() {
  return (
    <main className="bg-background">
      <section className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">Política de Privacidad</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          <strong>Última actualización: 19 de mayo de 2026</strong>
        </p>

        <p className="mt-6 text-base leading-7">
          Esta Política de Privacidad describe Nuestras políticas y procedimientos sobre la recopilación, uso y divulgación de Su información cuando Usted utiliza el Servicio, e informa sobre Sus derechos de privacidad y cómo la ley Lo protege.
        </p>
        <p className="mt-4 text-base leading-7">
          Utilizamos Sus Datos Personales para prestar y mejorar el Servicio. Al usar el Servicio, Usted acepta la recopilación y el uso de información conforme a esta Política de Privacidad.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Interpretación y Definiciones
        </h2>

        <h3 className="mt-8 text-xl font-semibold">Interpretación</h3>
        <p className="mt-4 text-base leading-7">
          Las palabras cuya letra inicial aparece en mayúscula tienen el significado definido en las siguientes condiciones. Las definiciones siguientes tendrán el mismo significado, indistintamente de si aparecen en singular o en plural.
        </p>

        <h3 className="mt-8 text-xl font-semibold">Definiciones</h3>
        <p className="mt-4 text-base leading-7">Para los efectos de esta Política de Privacidad:</p>
        <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-7">
          <li>
            <strong>Empresa</strong> (referida como "la Empresa", "Nosotros", "Nos" o "Nuestro/a" en este Acuerdo) hace referencia a {siteConfig.legalEntity}.
          </li>
          <li>
            <strong>Cookies</strong> son archivos pequeños que un sitio web coloca en Su computadora, dispositivo móvil o cualquier otro dispositivo, y que contienen los detalles de Su historial de navegación en ese sitio, entre otros usos.
          </li>
          <li>
            <strong>País</strong> hace referencia a: Texas, Estados Unidos.
          </li>
          <li>
            <strong>Dispositivo</strong> se refiere a cualquier aparato que pueda acceder al Servicio, como una computadora, un celular o una tableta digital.
          </li>
          <li>
            <strong>Datos Personales</strong> es toda información relacionada con una persona identificada o identificable.
          </li>
          <li>
            <strong>Servicio</strong> se refiere al Sitio Web, el cual es un servicio de generación de prospectos que conecta a consumidores con proveedores locales de servicios de vidrio automotriz en el área de Dallas-Fort Worth.
          </li>
          <li>
            <strong>Proveedor de Servicio</strong> se refiere a cualquier persona física o moral que procese los datos por cuenta de la Empresa. Comprende a empresas o personas contratadas por la Empresa para facilitar el Servicio, prestarlo en nombre de la Empresa, ejecutar tareas relacionadas con el Servicio o ayudar a la Empresa a analizar cómo se utiliza el Servicio.
          </li>
          <li>
            <strong>Proveedor de Vidrio Automotriz</strong> se refiere a un taller de vidrio automotriz independiente, de terceros, con quien compartimos Su información de contacto para que pueda ofrecerle una cotización o atender Su necesidad de vidrio automotriz.
          </li>
          <li>
            <strong>Datos de Uso</strong> se refiere a los datos recopilados automáticamente, ya sea por el uso del Servicio o generados por la propia infraestructura del Servicio (por ejemplo, la duración de la visita a una página).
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

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Recopilación y Uso de Sus Datos Personales
        </h2>

        <h3 className="mt-8 text-xl font-semibold">Tipos de Datos Recopilados</h3>

        <h4 className="mt-6 text-lg font-semibold">Datos Personales</h4>
        <p className="mt-4 text-base leading-7">
          Al utilizar Nuestro Servicio, podemos solicitarle cierta información de identificación personal que sirva para contactarlo o identificarlo. Esta información puede incluir, sin limitarse a:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7">
          <li>Correo electrónico</li>
          <li>Nombre y apellido</li>
          <li>Número de teléfono</li>
          <li>Domicilio, estado, código postal, ciudad</li>
          <li>Información del vehículo (marca, modelo, año)</li>
          <li>Descripción de Su problema de vidrio automotriz</li>
          <li>Datos de Uso</li>
        </ul>

        <h4 className="mt-6 text-lg font-semibold">Datos de Uso</h4>
        <p className="mt-4 text-base leading-7">
          Los Datos de Uso se recopilan de forma automática al utilizar el Servicio.
        </p>
        <p className="mt-4 text-base leading-7">
          Los Datos de Uso pueden incluir información como la dirección de Protocolo de Internet (dirección IP) de Su Dispositivo, el tipo y la versión de navegador, las páginas de Nuestro Servicio que Usted visita, la fecha y hora de Su visita, el tiempo que permanece en cada página, identificadores únicos del dispositivo y otros datos de diagnóstico.
        </p>
        <p className="mt-4 text-base leading-7">
          Cuando Usted accede al Servicio desde un dispositivo móvil, podemos recopilar automáticamente cierta información, incluyendo, sin limitarse a, el tipo de dispositivo móvil que utiliza, el identificador único de Su dispositivo móvil, la dirección IP del mismo, Su sistema operativo móvil, el tipo de navegador móvil de Internet que utiliza, identificadores únicos del dispositivo y otros datos de diagnóstico.
        </p>

        <h4 className="mt-6 text-lg font-semibold">Tecnologías de Rastreo y Cookies</h4>
        <p className="mt-4 text-base leading-7">
          Utilizamos Cookies y tecnologías de rastreo similares para registrar la actividad en Nuestro Servicio y almacenar cierta información. Las tecnologías empleadas incluyen balizas, etiquetas y scripts que sirven para recopilar y rastrear información, así como para mejorar y analizar Nuestro Servicio.
        </p>
        <p className="mt-4 text-base leading-7">
          Las Cookies pueden ser "Persistentes" o "de Sesión". Las Cookies Persistentes permanecen en Su computadora o dispositivo móvil aun cuando Usted se desconecta, mientras que las Cookies de Sesión se eliminan al cerrar Su navegador.
        </p>
        <p className="mt-4 text-base leading-7">
          Utilizamos Cookies de Sesión y Persistentes para los siguientes fines:
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-7">
          <li>
            <strong>Cookies Necesarias o Esenciales</strong> (de Sesión) — indispensables para prestarle los servicios disponibles en el Sitio Web y permitirle usar algunas de sus funciones.
          </li>
          <li>
            <strong>Cookies de Funcionalidad</strong> (Persistentes) — nos permiten recordar las opciones que Usted elige al usar el Sitio Web, como Su preferencia de idioma.
          </li>
          <li>
            <strong>Cookies Analíticas</strong> (Persistentes) — Nos ayudan a entender cómo interactúan los visitantes con el Sitio Web para que podamos mejorar el Servicio.
          </li>
        </ul>
        <p className="mt-4 text-base leading-7">
          Usted puede configurar Su navegador para rechazar todas las Cookies o para avisarle cuando se envíe una Cookie. Si no acepta Cookies, es posible que no pueda usar algunas partes de Nuestro Servicio.
        </p>

        <h3 className="mt-8 text-xl font-semibold">Uso de Sus Datos Personales</h3>
        <p className="mt-4 text-base leading-7">
          La Empresa puede usar Sus Datos Personales para los siguientes fines:
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-7">
          <li>
            <strong>Para prestar y mantener Nuestro Servicio</strong>, incluyendo el monitoreo del uso del Servicio.
          </li>
          <li>
            <strong>Para compartir Su información de contacto con Proveedores de Vidrio Automotriz</strong>, a fin de que puedan comunicarse con Usted respecto a la cotización o el servicio que solicitó. Consulte la sección "Compartición de Prospectos y Divulgación a Proveedores" más adelante.
          </li>
          <li>
            <strong>Para contactarlo</strong> por correo electrónico, llamadas telefónicas, SMS u otras formas equivalentes de comunicación electrónica relacionadas con Su solicitud, incluidas las comunicaciones de Nuestros Proveedores de Vidrio Automotriz.
          </li>
          <li>
            <strong>Para atender Sus solicitudes</strong>: atender y gestionar las solicitudes que Usted Nos haga.
          </li>
          <li>
            <strong>Para transferencias comerciales</strong>: podemos usar Su información para evaluar o realizar una fusión, escisión, reestructuración, reorganización, disolución u otra venta o transferencia de la totalidad o parte de Nuestros activos.
          </li>
          <li>
            <strong>Para otros fines</strong>: podemos usar Su información para fines como análisis de datos, identificación de tendencias de uso, medición de la efectividad de Nuestras campañas promocionales, y para evaluar y mejorar el Servicio.
          </li>
        </ul>
        <p className="mt-4 text-base leading-7">
          Podemos compartir Su información personal en las siguientes situaciones:
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-7">
          <li>
            <strong>Con Proveedores de Vidrio Automotriz</strong> (consulte la sección de Compartición de Prospectos más adelante).
          </li>
          <li>
            <strong>Con Proveedores de Servicio</strong>: podemos compartir Su información personal con Proveedores de Servicio para monitorear y analizar el uso del Servicio, o para facilitar las comunicaciones con Usted.
          </li>
          <li>
            <strong>Para transferencias comerciales</strong>: podemos compartir o transferir Su información personal en relación con, o durante negociaciones de, cualquier fusión, venta de activos de la Empresa, financiamiento o adquisición.
          </li>
          <li>
            <strong>Con autoridades</strong> cuando la ley lo exija o en respuesta a solicitudes válidas de autoridades públicas.
          </li>
          <li>
            <strong>Con Su consentimiento</strong>: podemos divulgar Su información personal para cualquier otro fin con Su consentimiento.
          </li>
        </ul>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Compartición de Prospectos y Divulgación a Proveedores
        </h2>
        <p className="mt-4 text-base leading-7">
          Este sitio web es un servicio de generación de prospectos. Cuando Usted envía Su información de contacto a través de Nuestro Servicio (ya sea mediante el formulario de solicitud de cotización o llamando al número telefónico publicado en el Sitio Web), compartimos Su información con uno o más Proveedores de Vidrio Automotriz locales y con licencia que operan en Su zona geográfica. Estos Proveedores se pondrán en contacto con Usted directamente para ofrecerle una cotización o agendar el servicio.
        </p>
        <p className="mt-4 text-base leading-7">
          Nosotros no realizamos directamente trabajos de reparación, reemplazo ni servicios relacionados de vidrio automotriz. Los Proveedores de Vidrio Automotriz operan de manera independiente a {siteConfig.legalEntity}, y cualquier contrato por servicios es exclusivamente entre Usted y el Proveedor que elija contratar.
        </p>
        <p className="mt-4 text-base leading-7">
          Al enviar Su información, Usted consiente esta compartición.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Consentimiento de Comunicaciones
        </h2>
        <p className="mt-4 text-base leading-7">
          Al enviar Su información mediante Nuestro formulario de solicitud de cotización o al llamarnos, Usted consiente recibir comunicaciones de {siteConfig.legalEntity} y de Nuestros Proveedores de Vidrio Automotriz por llamada telefónica, mensaje de texto (SMS) y correo electrónico relacionadas con Su solicitud. Pueden aplicarse tarifas estándar de mensajes y datos a las comunicaciones por SMS.
        </p>
        <p className="mt-4 text-base leading-7">
          Usted puede darse de baja de las comunicaciones por SMS en cualquier momento respondiendo STOP a cualquier mensaje de texto que reciba. Para darse de baja de los correos electrónicos, haga clic en el enlace de cancelación de suscripción incluido en cualquier correo de marketing, o escríbanos a{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-primary underline hover:text-primary/80"
          >
            {siteConfig.email}
          </a>
          .
        </p>
        <p className="mt-4 text-base leading-7">
          Este consentimiento no es condición para ninguna compra. Aun si Usted opta por no recibir comunicaciones de marketing, Nosotros o Nuestros Proveedores de Vidrio Automotriz podemos seguir contactándolo en relación con la cotización o el servicio específico que Usted solicitó.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Sus Derechos</h2>
        <p className="mt-4 text-base leading-7">
          Dependiendo del estado donde Usted resida, puede tener derechos sobre Su información personal, entre ellos:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7">
          <li>El derecho a saber qué información personal recopilamos sobre Usted.</li>
          <li>El derecho a solicitar la eliminación de Su información personal.</li>
          <li>El derecho a corregir información personal inexacta.</li>
          <li>El derecho a oponerse a la venta o a la compartición de Su información personal con fines de publicidad conductual entre contextos.</li>
          <li>El derecho a no recibir trato discriminatorio por ejercer estos derechos.</li>
        </ul>
        <p className="mt-4 text-base leading-7">
          Los residentes de Texas tienen derechos adicionales bajo la Texas Data Privacy and Security Act (TDPSA — Ley de Privacidad y Seguridad de Datos de Texas), vigente desde julio de 2024. Los residentes de California tienen derechos bajo la California Consumer Privacy Act (CCPA — Ley de Privacidad del Consumidor de California) y la California Privacy Rights Act (CPRA — Ley de Derechos de Privacidad de California).
        </p>
        <p className="mt-4 text-base leading-7">
          Para ejercer cualquiera de estos derechos, escríbanos a{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-primary underline hover:text-primary/80"
          >
            {siteConfig.email}
          </a>
          . Responderemos a las solicitudes verificables del consumidor dentro de los plazos exigidos por la legislación aplicable.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Conservación de Sus Datos Personales
        </h2>
        <p className="mt-4 text-base leading-7">
          La Empresa conservará Sus Datos Personales solo durante el tiempo necesario para los fines establecidos en esta Política de Privacidad. Conservaremos y utilizaremos Sus Datos Personales en la medida necesaria para cumplir con Nuestras obligaciones legales, resolver disputas y hacer valer Nuestros acuerdos y políticas.
        </p>
        <p className="mt-4 text-base leading-7">
          La Empresa también conservará los Datos de Uso con fines de análisis interno. Los Datos de Uso generalmente se conservan por un periodo más breve, salvo cuando esos datos se utilizan para reforzar la seguridad o mejorar el funcionamiento del Servicio.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Transferencia de Sus Datos Personales
        </h2>
        <p className="mt-4 text-base leading-7">
          Su información, incluidos los Datos Personales, se procesa en las oficinas operativas de la Empresa y en cualquier otro lugar donde se encuentren las partes involucradas en el procesamiento. Su consentimiento a esta Política de Privacidad, seguido del envío de dicha información, constituye Su acuerdo con esa transferencia.
        </p>
        <p className="mt-4 text-base leading-7">
          La Empresa tomará todas las medidas razonablemente necesarias para que Sus datos se traten de manera segura y conforme a esta Política de Privacidad.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Seguridad de Sus Datos Personales
        </h2>
        <p className="mt-4 text-base leading-7">
          La seguridad de Sus Datos Personales es importante para Nosotros, pero recuerde que ningún método de transmisión por Internet ni de almacenamiento electrónico es 100% seguro. Aunque procuramos emplear medios comercialmente aceptables para proteger Sus Datos Personales, no podemos garantizar su seguridad absoluta.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Privacidad de Menores</h2>
        <p className="mt-4 text-base leading-7">
          Nuestro Servicio no está dirigido a personas menores de 18 años. No recopilamos a sabiendas información de identificación personal de menores de 18 años. Si Usted es padre, madre o tutor y se entera de que Su hijo Nos ha proporcionado Datos Personales, por favor contáctenos. Si llegamos a tener conocimiento de que recopilamos Datos Personales de alguien menor de 18 años sin verificación del consentimiento parental, tomaremos medidas para eliminar esa información de Nuestros servidores.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Enlaces a Otros Sitios Web</h2>
        <p className="mt-4 text-base leading-7">
          Nuestro Servicio puede contener enlaces a otros sitios web que no son operados por Nosotros. Si Usted hace clic en un enlace de un tercero, será redirigido al sitio de ese tercero. Le recomendamos enfáticamente revisar la Política de Privacidad de cada sitio que visite.
        </p>
        <p className="mt-4 text-base leading-7">
          No tenemos control sobre, ni asumimos responsabilidad por, el contenido, las políticas de privacidad ni las prácticas de sitios o servicios de terceros.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Cambios a esta Política de Privacidad
        </h2>
        <p className="mt-4 text-base leading-7">
          Podemos actualizar esta Política de Privacidad de vez en cuando. Le notificaremos cualquier cambio publicando la nueva Política de Privacidad en esta página y actualizando la fecha de "Última actualización" en la parte superior.
        </p>
        <p className="mt-4 text-base leading-7">
          Le recomendamos revisar esta Política de Privacidad periódicamente para detectar cambios. Las modificaciones surten efecto cuando se publican en esta página.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Contáctenos</h2>
        <p className="mt-4 text-base leading-7">
          Si tiene cualquier pregunta sobre esta Política de Privacidad, puede escribirnos a:{" "}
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
