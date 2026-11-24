import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

/* =========================================================
   CASA ROCÍO — APARTMENT INTRO

   Presentación del alojamiento.
   Diseño editorial mediterráneo.
========================================================= */

export default async function ApartmentIntro() {
  const t = await getTranslations("ApartmentIntro");

  return (
    <section
      id="apartamento"
      aria-labelledby="apartment-intro-title"
      className="
        relative scroll-mt-28
        overflow-hidden
        bg-background
        py-20
        sm:py-24
        lg:py-28
      "
    >
      {/* =====================================================
          CONTENEDOR PRINCIPAL
      ===================================================== */}

      <div
        className="
          mx-auto grid w-full
          max-w-[1600px]
          items-center
          gap-10 px-5
          sm:gap-12 sm:px-8
          lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]
          lg:gap-14 lg:px-12
          xl:gap-20
          2xl:px-16
        "
      >
        {/* ===================================================
            COLUMNA IZQUIERDA
        =================================================== */}

        <div className="min-w-0">
          {/* ETIQUETA */}

          <p
            className="
              text-[11px] font-semibold
              uppercase tracking-[0.22em]
              text-[#A27355]
              sm:text-[12px]
            "
          >
            {t("eyebrow")}
          </p>

          {/* TITULAR */}

          <h2
            id="apartment-intro-title"
            className="
  mt-8 max-w-200
  font-serif font-medium
  text-[clamp(2.1rem,8.8vw,2.65rem)]
  leading-[1.08]
  tracking-tight
  text-pine
  sm:mt-9
  sm:text-[clamp(3rem,4.4vw,4.9rem)]
"
          >
            <span className="block">{t("titleFirst")}</span>

            <span className="block">
              {t("titleSecond")}{" "}
              <em
                className="
                  font-normal
                  text-terracotta
                "
              >
                {t("titleAccent")}
              </em>
            </span>
          </h2>
        </div>

        {/* ===================================================
            COLUMNA DERECHA
        =================================================== */}

        <div className="min-w-0">
          {/* PRIMER PÁRRAFO */}

          <p
            className="
              max-w-162.5
              text-[16px]
              leading-8
              text-muted
              sm:text-[17px]
              lg:text-[17px]
              2xl:text-[18px]
            "
          >
            {t("descriptionOne")}
          </p>

          {/* SEGUNDO PÁRRAFO */}

          <p
            className="
              mt-5
              max-w-162.5
              text-[16px]
              leading-8
              text-muted
              sm:mt-6
              sm:text-[17px]
              lg:text-[17px]
              2xl:text-[18px]
            "
          >
            {t("descriptionTwo")}
          </p>

          {/* =================================================
              ENLACE A LA GALERÍA
          ================================================= */}

          <Link
            href="/#galeria"
            className="
              group mt-7 inline-flex
              min-h-11 items-center
              justify-between gap-9
              border-b border-terracotta
              pb-3
              text-[14px] font-semibold
              text-pine no-underline
              transition-colors duration-300
              hover:text-sea
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-sea
              sm:mt-8
            "
          >
            <span>{t("action")}</span>

            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="
                shrink-0
                transition-transform duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
                motion-reduce:transition-none
              "
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
