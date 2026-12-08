import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Facebook,
  Heart,
  HeartPulse,
  Instagram,
  MapPin,
  Menu,
  Milk,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
  Target,
  TrendingUp,
  Truck,
  X,
  Wheat,
} from "lucide-react";

const appsScriptUrl = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL?.trim() ?? "";
const marathiDigits = "०१२३४५६७८९";

function normalizeMarathiDigits(value) {
  return value.replace(/[०-९]/g, (digit) => String(marathiDigits.indexOf(digit)));
}

function normalizeDigitInput(event) {
  event.currentTarget.value = normalizeMarathiDigits(event.currentTarget.value);
}

const products = [
  {
    id: "annapurna",
    name: "Annapurna",
    image: "/images/annapurna-pack.png",
    accent: "purple",
  },
  {
    id: "doodhSamrat",
    name: "Doodh Samrat",
    image: "/images/doodh-samrat-pack.png",
    accent: "orange",
  },
  {
    id: "maharaja",
    name: "Maharaja",
    image: "/images/maharaja-pack.png",
    accent: "violet",
  },
  {
    id: "hirkani",
    name: "Hirkani",
    image: "/images/hirkani-pack.png",
    accent: "red",
  },
  {
    id: "sukanyaI",
    name: "Sukanya I",
    image: "/images/sukanya-i-pack.png",
    accent: "green",
  },
  {
    id: "sukanyaII",
    name: "Sukanya II",
    image: "/images/sukanya-ii-pack.png",
    accent: "purple",
  },
  {
    id: "garbhashakti",
    name: "Garbhashakti",
    image: "/images/garbhashakti-pack.png",
    accent: "pink",
  },
  {
    id: "tranzistar",
    name: "Tranzistar",
    image: "/images/tranzistar-pack.png",
    accent: "orange",
  },
];

const articles = [
  { id: "feed", number: "01", readTime: 4 },
  { id: "care", number: "02", readTime: 3 },
  { id: "calving", number: "03", readTime: 5 },
];

const productionSteps = [
  { id: "assess", icon: HeartPulse },
  { id: "advice", icon: Stethoscope },
  { id: "choose", icon: Wheat },
  { id: "portion", icon: Scale },
  { id: "cleanliness", icon: Sparkles },
  { id: "milkQuality", icon: TrendingUp },
];

const navigation = [
  ["nav.home", "#home"],
  ["nav.products", "#products"],
  ["nav.about", "#about"],
  ["nav.journal", "#journal"],
  ["nav.contact", "#contact"],
];

function BrandMark({ light = false }) {
  const { t } = useTranslation();

  return (
    <a className={`brand${light ? " brand--light" : ""}`} href="#home" aria-label={t("brand.homeLabel")}>
      <img className="brand__logo" src="/images/krushi-kranti-logo.png" alt="" />
      <span className="brand__text">
        <strong>KRUSHI KRANTI</strong>
        <span>{t("brand.tagline")}</span>
      </span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, copy, centered = false }) {
  return (
    <div className={`section-heading${centered ? " section-heading--center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function Header({ onOpenDistributor }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  function changeLanguage(language) {
    i18n.changeLanguage(language);
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="topline">
        <div className="container topline__inner">
          <span>{t("header.tagline")}</span>
          <a href="tel:+919673535000">
            <Phone size={13} aria-hidden="true" />
            +91 96735 35000
          </a>
        </div>
      </div>
      <div className="container nav-wrap">
        <BrandMark />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? t("header.closeMenu") : t("header.openMenu")}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav
          className={`navigation${menuOpen ? " navigation--open" : ""}`}
          id="primary-navigation"
          aria-label={t("header.navLabel")}
        >
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {t(label)}
            </a>
          ))}
          <div className="language-switch" role="group" aria-label={t("header.languageLabel")}>
            <button
              type="button"
              aria-pressed={i18n.resolvedLanguage === "en"}
              onClick={() => changeLanguage("en")}
            >
              {t("language.english")}
            </button>
            <button
              type="button"
              aria-pressed={i18n.resolvedLanguage === "mr"}
              onClick={() => changeLanguage("mr")}
            >
              {t("language.marathi")}
            </button>
          </div>
          <button
            className="nav-cta"
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenDistributor();
            }}
          >
            {t("nav.distributor")} <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero" id="home">
      <div className="container hero__inner">
        <div className="hero__copy" data-reveal="left">
          <div className="hero__eyebrow">
            <span className="eyebrow-line" />
            {t("hero.eyebrow")}
          </div>
          <h1>
            {t("hero.titleFirst")}
            <br />
            <span>{t("hero.titleSecond")}</span>
          </h1>
          <p>{t("hero.copy")}</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#products">
              {t("hero.productsButton")} <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#about">
              {t("hero.aboutButton")} <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="hero__proof">
            <span className="proof-icon"><Check size={15} /></span>
            {t("hero.proof")}
          </div>
        </div>
        <div className="hero__visual" data-reveal="right">
          <div className="hero__image-frame">
            <img
              src="/images/hero-farmer.jpg"
              alt={t("hero.imageAlt")}
              loading="eager"
            />
            <div className="hero__image-shade" />
            <div className="hero__image-note">
              <span className="note-icon"><Milk size={17} /></span>
              <span>
                <strong>{t("hero.imageNoteTitle")}</strong>
                <small>{t("hero.imageNoteCopy")}</small>
              </span>
            </div>
          </div>
          <div className="hero__stamp">
            <span>{t("hero.stampLine")}</span>
            <strong>{t("hero.stampWord")}</strong>
            <Milk size={20} aria-hidden="true" />
          </div>
          <span className="hero__spark hero__spark--one" aria-hidden="true">✳</span>
          <span className="hero__spark hero__spark--two" aria-hidden="true">✳</span>
        </div>
      </div>
      <div className="container hero__bottom">
        <span>{t("hero.bottomLine")}</span>
        <a href="#products" aria-label={t("hero.scrollLabel")}><ArrowDown size={18} /></a>
      </div>
    </section>
  );
}

function ProductCard({ product, index }) {
  const { t } = useTranslation();
  const productKey = `products.items.${product.id}`;

  return (
    <article className={`product-card product-card--${product.accent}`} data-reveal="up">
      <div className="product-card__image">
        <span className="product-card__number">{String(index + 1).padStart(2, "0")}</span>
        <img src={product.image} alt={`${product.name} ${t("products.feedBagAlt")}`} loading="lazy" />
      </div>
      <div className="product-card__content">
        <span className="product-card__type">{t(`${productKey}.type`)}</span>
        <h3>{product.name}</h3>
        <p>{t(`${productKey}.description`)}</p>
        <div className="product-card__footer">
          <span><BadgeCheck size={15} aria-hidden="true" /> {t(`${productKey}.note`)}</span>
          <a href="#contact" aria-label={t("products.askAbout", { name: product.name })}>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}

function Products() {
  const { t } = useTranslation();

  return (
    <section className="section products" id="products">
      <div className="container">
        <div className="products__top" data-reveal="up">
          <SectionHeading
            eyebrow={t("products.eyebrow")}
            title={<>{t("products.titleFirst")} <span>{t("products.titleSecond")}</span></>}
            copy={t("products.copy")}
          />
          <a className="products__contact-link" href="#contact">
            {t("products.help")} <span>{t("products.contact")} <ArrowUpRight size={15} /></span>
          </a>
        </div>
        <div className="product-grid">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        <p className="products__disclaimer">{t("products.disclaimer")}</p>
        <a className="products__steps-link" href="#milk-production">
          {t("products.stepsLink")} <ArrowRight size={15} />
        </a>
      </div>
    </section>
  );
}

function ProductionSteps() {
  const { t } = useTranslation();

  return (
    <section className="section production-steps" id="milk-production">
      <div className="container">
        <div className="production-steps__top" data-reveal="up">
          <SectionHeading
            eyebrow={t("productionSteps.eyebrow")}
            title={<>{t("productionSteps.titleFirst")} <span>{t("productionSteps.titleSecond")}</span></>}
            copy={t("productionSteps.copy")}
          />
        </div>
        <div className="production-steps__grid">
          {productionSteps.map(({ id, icon: Icon }, index) => (
            <article className="production-step" key={id} data-reveal="up">
              <div className="production-step__top">
                <span className="production-step__icon"><Icon size={21} /></span>
                <span className="production-step__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{t(`productionSteps.items.${id}.title`)}</h3>
              <p>{t(`productionSteps.items.${id}.copy`)}</p>
            </article>
          ))}
        </div>
        <p className="production-steps__note" data-reveal="up">
          <ShieldCheck size={17} aria-hidden="true" />
          {t("productionSteps.note")}
        </p>
      </div>
    </section>
  );
}

function About() {
  const { t } = useTranslation();

  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="about__visual" data-reveal="left">
          <div className="about__image">
            <img
              src="/images/hero-farmer.jpg"
              alt={t("about.imageAlt")}
              loading="lazy"
            />
            <div className="about__image-caption">
              <Milk size={18} />
              <span>{t("about.imageCaption")}</span>
            </div>
          </div>
          <div className="about__badge">
            <Heart size={20} />
            <span>{t("about.badgeFirst")}<br />{t("about.badgeSecond")}</span>
          </div>
        </div>
        <div className="about__content" data-reveal="right">
          <SectionHeading
            eyebrow={t("about.eyebrow")}
            title={<>{t("about.titleFirst")}<br /><span>{t("about.titleSecond")}</span></>}
            copy={t("about.copy")}
          />
          <div className="about__values">
            <div className="value-card">
              <span className="value-card__icon"><ShieldCheck size={19} /></span>
              <div>
                <h3>{t("about.values.nutritionTitle")}</h3>
                <p>{t("about.values.nutritionCopy")}</p>
              </div>
            </div>
            <div className="value-card">
              <span className="value-card__icon"><Milk size={19} /></span>
              <div>
                <h3>{t("about.values.careTitle")}</h3>
                <p>{t("about.values.careCopy")}</p>
              </div>
            </div>
            <div className="value-card">
              <span className="value-card__icon"><Truck size={19} /></span>
              <div>
                <h3>{t("about.values.farmerTitle")}</h3>
                <p>{t("about.values.farmerCopy")}</p>
              </div>
            </div>
          </div>
          <div className="about-director">
            <img src="/images/director-revan-jadhav.png" alt="" loading="lazy" />
            <span>
              <small>{t("about.directorRole")}</small>
              <strong>{t("about.directorName")}</strong>
            </span>
          </div>
          <a className="button button--outline" href="#contact">
            {t("about.teamButton")} <ArrowRight size={16} />
          </a>
        </div>
      </div>
      <div className="container purpose-grid" data-reveal="up">
        <article className="purpose-card">
          <span className="purpose-card__icon"><Sprout size={21} /></span>
          <small>{t("about.missionEyebrow")}</small>
          <h3>{t("about.missionTitle")}</h3>
          <p>{t("about.missionCopy")}</p>
        </article>
        <article className="purpose-card purpose-card--vision">
          <span className="purpose-card__icon"><Target size={21} /></span>
          <small>{t("about.visionEyebrow")}</small>
          <h3>{t("about.visionTitle")}</h3>
          <p>{t("about.visionCopy")}</p>
        </article>
      </div>
    </section>
  );
}

function DistributorApplication({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const frameRef = useRef(null);
  const requestIdRef = useRef("");
  const timeoutRef = useRef(null);
  const productGroupRef = useRef(null);
  const [submission, setSubmission] = useState({ status: "idle", message: "" });
  const [step, setStep] = useState(0);
  const { t, i18n } = useTranslation();
  const stepKeys = ["personal", "business", "location", "capability"];

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape" && submission.status !== "pending") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, submission.status]);

  useEffect(() => {
    function handleResponse(event) {
      const data = event.data;
      if (
        event.source !== frameRef.current?.contentWindow ||
        data?.type !== "distributor-application-result" ||
        data.requestId !== requestIdRef.current
      ) {
        return;
      }

      window.clearTimeout(timeoutRef.current);
      requestIdRef.current = "";
      setSubmission({
        status: data.ok ? "success" : "error",
        message: data.ok
          ? t("distributor.form.success")
          : t(`distributor.form.errors.${data.errorCode || "submission_failed"}`),
      });

      if (data.ok) {
        formRef.current?.reset();
        setStep(0);
        productGroupRef.current?.querySelector("input")?.setCustomValidity(
          t("distributor.form.selectProductError"),
        );
      }
    }

    window.addEventListener("message", handleResponse);
    return () => {
      window.removeEventListener("message", handleResponse);
      window.clearTimeout(timeoutRef.current);
    };
  }, [i18n, t]);

  function handleProductChange() {
    const checkboxes = productGroupRef.current?.querySelectorAll('input[name="productInterests"]');
    const selected = Array.from(checkboxes ?? []).some((checkbox) => checkbox.checked);
    checkboxes?.[0]?.setCustomValidity(
      selected ? "" : t("distributor.form.selectProductError"),
    );
    setSubmission({ status: "idle", message: "" });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmission({ status: "idle", message: "" });

    if (!appsScriptUrl) {
      setSubmission({
        status: "error",
        message: t("distributor.form.notConnected"),
      });
      return;
    }

    const requestId = crypto.randomUUID();
    requestIdRef.current = requestId;
    setSubmission({ status: "pending", message: t("distributor.form.pending") });
    formRef.current.elements.namedItem("requestId").value = requestId;
    formRef.current.submit();

    timeoutRef.current = window.setTimeout(() => {
      if (requestIdRef.current === requestId) {
        requestIdRef.current = "";
        setSubmission({
          status: "error",
          message: t("distributor.form.timeout"),
        });
      }
    }, 30000);
  }

  function goToNextStep() {
    const activeStep = formRef.current?.querySelectorAll(".distributor-form__section")[step];
    const invalidField = Array.from(activeStep?.querySelectorAll("input, select, textarea") ?? [])
      .find((field) => !field.checkValidity());
    if (invalidField) {
      invalidField.reportValidity();
      return;
    }
    setStep((currentStep) => Math.min(currentStep + 1, stepKeys.length - 1));
  }

  useEffect(() => {
    productGroupRef.current
      ?.querySelector("input")
      ?.setCustomValidity(t("distributor.form.selectProductError"));
  }, [t]);

  useEffect(() => {
    if (isOpen) dialogRef.current?.scrollTo(0, 0);
  }, [isOpen, step]);

  if (!isOpen) return null;

  return (
    <div className="dialog-backdrop distributor-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && submission.status !== "pending") onClose();
    }}>
      <section
        ref={dialogRef}
        className="distributor-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="distributor-title"
      >
        <button
          className="article-dialog__close"
          type="button"
          autoFocus
          onClick={onClose}
          aria-label={t("distributor.form.close")}
          disabled={submission.status === "pending"}
        >
          <X size={20} />
        </button>
        <div className="distributor-dialog__heading">
          <span className="distributor-dialog__brandmark" aria-hidden="true">
            <Sprout size={21} strokeWidth={1.8} />
          </span>
          <div>
            <span className="eyebrow">{t("distributor.eyebrow")}</span>
            <h2 id="distributor-title">
              {t("distributor.titleFirst")} <span>{t("distributor.titleSecond")}</span>
            </h2>
          </div>
          <p>{t("distributor.intro")}</p>
        </div>
        <div
          className="distributor-steps"
          aria-label={t("distributor.form.stepProgress", {
            current: step + 1,
            total: stepKeys.length,
          })}
        >
          {stepKeys.map((key, index) => (
            <div
              className={`distributor-steps__item${index === step ? " is-active" : ""}${index < step ? " is-complete" : ""}`}
              key={key}
              aria-current={index === step ? "step" : undefined}
            >
              <span>{index < step ? <Check size={14} /> : `0${index + 1}`}</span>
              <small>{t(`distributor.sections.${key}`)}</small>
            </div>
          ))}
        </div>
        <form
          ref={formRef}
          className="distributor-form"
          method="POST"
          action={appsScriptUrl || undefined}
          target="distributor-submission-frame"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="requestId" />
          <label className="distributor-form__honeypot" aria-hidden="true">
            {t("distributor.form.honeypot")}
            <input name="website" tabIndex="-1" autoComplete="off" />
          </label>

          <fieldset className="distributor-form__section" hidden={step !== 0}>
            <legend><span>01</span> {t("distributor.sections.personal")}</legend>
            <div className="distributor-fields">
              <label>
                {t("distributor.form.fullName")} <span className="required">*</span>
                <input autoComplete="name" name="fullName" placeholder={t("distributor.form.fullNamePlaceholder")} minLength={2} maxLength={100} required />
              </label>
              <label>
                {t("distributor.form.mobile")} <span className="required">*</span>
                <input type="tel" autoComplete="tel" inputMode="tel" name="mobile" placeholder={t("distributor.form.mobilePlaceholder")} minLength={10} maxLength={18} onInput={normalizeDigitInput} required />
              </label>
              <label>
                {t("distributor.form.whatsapp")} <span className="optional">{t("distributor.form.whatsappOptional")}</span>
                <input type="tel" inputMode="tel" name="whatsapp" placeholder={t("distributor.form.whatsappPlaceholder")} minLength={10} maxLength={18} onInput={normalizeDigitInput} />
              </label>
              <label>
                {t("distributor.form.email")} <span className="optional">{t("distributor.form.optional")}</span>
                <input type="email" autoComplete="email" name="email" placeholder={t("distributor.form.emailPlaceholder")} maxLength={150} />
              </label>
            </div>
          </fieldset>

          <fieldset className="distributor-form__section" hidden={step !== 1}>
            <legend><span>02</span> {t("distributor.sections.business")}</legend>
            <div className="distributor-fields">
              <label>
                {t("distributor.form.businessName")} <span className="required">*</span>
                <input autoComplete="organization" name="businessName" placeholder={t("distributor.form.businessNamePlaceholder")} minLength={2} maxLength={150} required />
              </label>
              <label>
                {t("distributor.form.businessType")} <span className="required">*</span>
                <span className="select-wrap">
                  <select name="businessType" defaultValue="" required>
                    <option value="" disabled>{t("distributor.form.businessTypePlaceholder")}</option>
                    <option value="Proprietorship">{t("distributor.form.options.businessType.proprietorship")}</option>
                    <option value="Partnership">{t("distributor.form.options.businessType.partnership")}</option>
                    <option value="LLP / Private Limited Company">{t("distributor.form.options.businessType.company")}</option>
                    <option value="Co-operative">{t("distributor.form.options.businessType.cooperative")}</option>
                    <option value="Other">{t("distributor.form.options.businessType.other")}</option>
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </label>
              <label>
                {t("distributor.form.yearsInBusiness")} <span className="required">*</span>
                <span className="select-wrap">
                  <select name="yearsInBusiness" defaultValue="" required>
                    <option value="" disabled>{t("distributor.form.experiencePlaceholder")}</option>
                    <option value="New to distribution">{t("distributor.form.options.experience.new")}</option>
                    <option value="Less than 1 year">{t("distributor.form.options.experience.underOne")}</option>
                    <option value="1-3 years">{t("distributor.form.options.experience.oneToThree")}</option>
                    <option value="4-7 years">{t("distributor.form.options.experience.fourToSeven")}</option>
                    <option value="8+ years">{t("distributor.form.options.experience.eightPlus")}</option>
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </label>
              <label>
                {t("distributor.form.existingBrands")} <span className="optional">{t("distributor.form.optional")}</span>
                <input name="existingBrands" placeholder={t("distributor.form.existingBrandsPlaceholder")} maxLength={200} />
              </label>
            </div>
          </fieldset>

          <fieldset className="distributor-form__section" hidden={step !== 2}>
            <legend><span>03</span> {t("distributor.sections.location")}</legend>
            <div className="distributor-fields">
              <label>
                {t("distributor.form.cityTaluka")} <span className="required">*</span>
                <input autoComplete="address-level2" name="cityTaluka" placeholder={t("distributor.form.cityPlaceholder")} maxLength={100} required />
              </label>
              <label>
                {t("distributor.form.district")} <span className="required">*</span>
                <input name="district" placeholder={t("distributor.form.districtPlaceholder")} maxLength={100} required />
              </label>
              <label>
                {t("distributor.form.state")} <span className="required">*</span>
                <input autoComplete="address-level1" name="state" placeholder={t("distributor.form.statePlaceholder")} maxLength={100} required />
              </label>
              <label>
                {t("distributor.form.pinCode")} <span className="required">*</span>
                <input autoComplete="postal-code" inputMode="numeric" name="pinCode" placeholder={t("distributor.form.pinPlaceholder")} pattern="[0-9]{6}" maxLength={6} onInput={normalizeDigitInput} required />
              </label>
              <label className="distributor-fields__full">
                {t("distributor.form.address")} <span className="required">*</span>
                <textarea autoComplete="street-address" name="businessAddress" rows={2} placeholder={t("distributor.form.addressPlaceholder")} maxLength={500} required />
              </label>
              <label className="distributor-fields__full">
                {t("distributor.form.serviceArea")} <span className="required">*</span>
                <textarea name="serviceArea" rows={2} placeholder={t("distributor.form.serviceAreaPlaceholder")} maxLength={500} required />
              </label>
            </div>
          </fieldset>

          <fieldset className="distributor-form__section" hidden={step !== 3}>
            <legend><span>04</span> {t("distributor.sections.capability")}</legend>
            <div className="distributor-fields">
              <label>
                {t("distributor.form.godown")} <span className="required">*</span>
                <span className="select-wrap">
                  <select name="godownAvailability" defaultValue="" required>
                    <option value="" disabled>{t("distributor.form.selectOption")}</option>
                    <option value="Yes, I have my own facility">{t("distributor.form.options.godown.own")}</option>
                    <option value="Yes, I rent a facility">{t("distributor.form.options.godown.rented")}</option>
                    <option value="Not yet, but I can arrange one">{t("distributor.form.options.godown.arrange")}</option>
                    <option value="No">{t("distributor.form.options.godown.no")}</option>
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </label>
              <label>
                {t("distributor.form.storageCapacity")} <span className="optional">{t("distributor.form.optional")}</span>
                <input name="godownCapacity" placeholder={t("distributor.form.storageCapacityPlaceholder")} maxLength={100} />
              </label>
              <label>
                {t("distributor.form.transport")} <span className="required">*</span>
                <span className="select-wrap">
                  <select name="transportAvailability" defaultValue="" required>
                    <option value="" disabled>{t("distributor.form.selectOption")}</option>
                    <option value="Own delivery vehicle">{t("distributor.form.options.transport.own")}</option>
                    <option value="Hired vehicle / transport partner">{t("distributor.form.options.transport.hired")}</option>
                    <option value="Can arrange transport when needed">{t("distributor.form.options.transport.arrange")}</option>
                    <option value="Not currently available">{t("distributor.form.options.transport.none")}</option>
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </label>
              <label>
                {t("distributor.form.gstStatus")} <span className="required">*</span>
                <span className="select-wrap">
                  <select name="gstStatus" defaultValue="" required>
                    <option value="" disabled>{t("distributor.form.gstPlaceholder")}</option>
                    <option value="Registered">{t("distributor.form.options.gst.registered")}</option>
                    <option value="Applied for GST">{t("distributor.form.options.gst.applied")}</option>
                    <option value="Not registered">{t("distributor.form.options.gst.unregistered")}</option>
                    <option value="Not applicable">{t("distributor.form.options.gst.exempt")}</option>
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </label>
              <label>
                {t("distributor.form.gstin")} <span className="optional">{t("distributor.form.gstinOptional")}</span>
                <input name="gstin" placeholder={t("distributor.form.gstinPlaceholder")} pattern="[0-9A-Za-z]{15}" maxLength={15} />
              </label>
              <label>
                {t("distributor.form.monthlySales")} <span className="optional">{t("distributor.form.estimate")}</span>
                <span className="select-wrap">
                  <select name="expectedMonthlySales" defaultValue="">
                    <option value="">{t("distributor.form.salesPlaceholder")}</option>
                    <option value="Up to 5 metric tonnes">{t("distributor.form.options.sales.upToFive")}</option>
                    <option value="5-15 metric tonnes">{t("distributor.form.options.sales.fiveToFifteen")}</option>
                    <option value="15-50 metric tonnes">{t("distributor.form.options.sales.fifteenToFifty")}</option>
                    <option value="More than 50 metric tonnes">{t("distributor.form.options.sales.aboveFifty")}</option>
                    <option value="Not sure yet">{t("distributor.form.options.sales.unsure")}</option>
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </label>
              <div className="distributor-fields__full distributor-product-choice">
                <span className="distributor-form__label">
                  {t("distributor.form.products")} <span className="required">*</span>
                </span>
                <div className="distributor-checkboxes" ref={productGroupRef}>
                  {[
                    ["Milking-cow feed", "distributor.form.options.products.milking"],
                    ["Calf and heifer feed", "distributor.form.options.products.calves"],
                    ["Gestation and transition feed", "distributor.form.options.products.transition"],
                    ["Full product range", "distributor.form.options.products.fullRange"],
                  ].map(([value, label]) => (
                    <label className="distributor-checkbox" key={value}>
                      <input
                        type="checkbox"
                        name="productInterests"
                        value={value}
                        onChange={handleProductChange}
                      />
                      <span className="distributor-checkbox__box"><Check size={13} /></span>
                      {t(label)}
                    </label>
                  ))}
                </div>
              </div>
              <label className="distributor-fields__full">
                {t("distributor.form.additionalNotes")} <span className="optional">{t("distributor.form.optional")}</span>
                <textarea name="additionalNotes" rows={3} placeholder={t("distributor.form.notesPlaceholder")} maxLength={1000} />
              </label>
            </div>
          </fieldset>

          {step === stepKeys.length - 1 && (
            <label className="distributor-consent">
              <input type="checkbox" name="consent" value="Yes" required />
              <span className="distributor-consent__box"><Check size={13} /></span>
              <span>
                {t("distributor.form.consent")} <span className="required">*</span>
              </span>
            </label>
          )}

          <div className="distributor-form__actions">
            {step > 0 && (
              <button
                className="button button--outline distributor-form__back"
                type="button"
                onClick={() => setStep((currentStep) => currentStep - 1)}
              >
                {t("distributor.form.back")}
              </button>
            )}
            {step < stepKeys.length - 1 ? (
              <button
                className="button button--primary distributor-form__next"
                type="button"
                onClick={goToNextStep}
              >
                {t("distributor.form.next")} <ArrowRight size={17} />
              </button>
            ) : (
              <button
                className="button button--primary distributor-form__submit"
                type="submit"
                disabled={submission.status === "pending"}
              >
                {submission.status === "pending" ? t("distributor.form.sending") : t("distributor.form.submit")}
                {submission.status === "pending" ? <CheckCircle2 size={17} /> : <ArrowRight size={17} />}
              </button>
            )}
          </div>
          {submission.message && (
            <p className={`distributor-form__status distributor-form__status--${submission.status}`} role={submission.status === "error" ? "alert" : "status"}>
              {submission.status === "success" && <CheckCircle2 size={17} />}
              {submission.status === "error" && <ShieldCheck size={17} />}
              {submission.status === "pending" && <Building2 size={17} />}
              {submission.message}
            </p>
          )}
        </form>
        <iframe
          ref={frameRef}
          className="distributor-form__response-frame"
          name="distributor-submission-frame"
          title="Distributor application response"
          tabIndex={-1}
        />
        <p className="distributor-form__privacy">{t("distributor.form.privacy")}</p>
      </section>
    </div>
  );
}

function JournalCard({ article, onSelect }) {
  const { t } = useTranslation();
  const articleKey = `journal.articles.${article.id}`;

  return (
    <article className="journal-card" data-reveal="up">
      <div className={`journal-card__art journal-card__art--${article.number}`}>
        <span className="journal-card__number">{article.number}</span>
        {article.number === "01" && <Milk size={46} strokeWidth={1.1} />}
        {article.number === "02" && <Heart size={46} strokeWidth={1.1} />}
        {article.number === "03" && <Milk size={46} strokeWidth={1.1} />}
        <span className="journal-card__art-label">{t("journal.artLabel")}</span>
      </div>
      <div className="journal-card__content">
        <span className="journal-card__category">{t(`${articleKey}.category`)}</span>
        <h3>{t(`${articleKey}.title`)}</h3>
        <p>{t(`${articleKey}.description`)}</p>
        <div className="journal-card__bottom">
          <span>{t("journal.readTime", { count: article.readTime })}</span>
          <button type="button" onClick={() => onSelect(article)}>
            {t("journal.readStory")} <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

function ArticleDialog({ article, onClose }) {
  const { t } = useTranslation();
  if (!article) return null;
  const articleKey = `journal.articles.${article.id}`;

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <article
        className="article-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="article-title"
      >
        <button className="article-dialog__close" type="button" onClick={onClose} aria-label={t("journal.closeArticle")}>
          <X size={20} />
        </button>
        <span className="eyebrow">
          {t(`${articleKey}.category`)} · {t("journal.readTime", { count: article.readTime })}
        </span>
        <h2 id="article-title">{t(`${articleKey}.title`)}</h2>
        {[0, 1, 2].map((paragraph) => (
          <p key={paragraph}>{t(`${articleKey}.body.${paragraph}`)}</p>
        ))}
        <a className="button button--primary" href="#contact" onClick={onClose}>
          {t("journal.talkToTeam")} <ArrowRight size={16} />
        </a>
      </article>
    </div>
  );
}

function Journal() {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const { t } = useTranslation();

  return (
    <section className="section journal" id="journal">
      <div className="container">
        <div className="journal__top" data-reveal="up">
          <SectionHeading
            eyebrow={t("journal.eyebrow")}
            title={<>{t("journal.titleFirst")}<br /><span>{t("journal.titleSecond")}</span></>}
            copy={t("journal.copy")}
          />
          <span className="journal__aside"><Milk size={17} /> {t("journal.aside")}</span>
        </div>
        <div className="journal-grid">
          {articles.map((article) => (
            <JournalCard key={article.id} article={article} onSelect={setSelectedArticle} />
          ))}
        </div>
      </div>
      <ArticleDialog article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useTranslation();

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      t("contact.whatsapp.greeting"),
      "",
      t("contact.whatsapp.name", { name: formData.get("name") }),
      t("contact.whatsapp.phone", { phone: formData.get("phone") }),
      t("contact.whatsapp.interest", { interest: formData.get("interest") }),
      t("contact.whatsapp.message", {
        message: formData.get("message") || t("contact.whatsapp.defaultMessage"),
      }),
    ].join("\n");
    const whatsappUrl = `https://wa.me/919673535000?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  return (
    <section className="contact" id="contact">
      <div className="container contact__grid">
        <div className="contact__copy" data-reveal="left">
          <span className="eyebrow eyebrow--light">{t("contact.eyebrow")}</span>
          <h2>{t("contact.titleFirst")}<br /><span>{t("contact.titleSecond")}</span></h2>
          <p>{t("contact.copy")}</p>
          <a className="contact__phone" href="tel:+919673535000">
            <span><Phone size={19} /></span>
            <span><small>{t("contact.callLabel")}</small><strong>+91 96735 35000</strong></span>
            <ArrowUpRight size={18} />
          </a>
          <div className="contact__location">
            <span><Milk size={18} /></span>
            <p>{t("contact.locationFirst")}<br /><strong>{t("contact.locationSecond")}</strong></p>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} data-reveal="right">
          <div className="contact-form__heading">
            <span className="eyebrow">{t("contact.formEyebrow")}</span>
            <h3>{t("contact.formTitle")}</h3>
            <p>{t("contact.formCopy")}</p>
          </div>
          <div className="form-row">
            <label>
              {t("contact.name")}
              <input autoComplete="name" name="name" placeholder={t("contact.namePlaceholder")} required />
            </label>
            <label>
              {t("contact.phone")}
              <input type="tel" autoComplete="tel" inputMode="tel" name="phone" placeholder={t("contact.phonePlaceholder")} minLength={8} maxLength={18} required />
            </label>
          </div>
          <label>
            {t("contact.interest")}
            <span className="select-wrap">
              <select name="interest" defaultValue="" required>
                <option value="" disabled>{t("contact.interestPlaceholder")}</option>
                {products.map((product) => <option key={product.id}>{product.name}</option>)}
                <option>{t("contact.generalGuidance")}</option>
                <option>{t("contact.becomingDealer")}</option>
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </span>
          </label>
          <label>
            {t("contact.message")} <span className="optional">{t("distributor.form.optional")}</span>
            <textarea name="message" rows="3" placeholder={t("contact.messagePlaceholder")} />
          </label>
          <button className="button button--primary contact-form__submit" type="submit">
            {t("contact.send")} <ArrowRight size={17} />
          </button>
          {submitted && (
            <p className="form-success" role="status">
              <Check size={16} /> {t("contact.opened")}
            </p>
          )}
          <span className="contact-form__privacy">{t("contact.privacy")}</span>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="container footer__main">
        <div className="footer__brand">
          <BrandMark light />
          <p>{t("footer.description").split("\n").map((line, index) => (
            <React.Fragment key={line}>{index > 0 && <br />}{line}</React.Fragment>
          ))}</p>
        </div>
        <div className="footer__links">
          <span>{t("footer.explore")}</span>
          {navigation.slice(1).map(([label, href]) => <a href={href} key={href}>{t(label)}</a>)}
        </div>
        <div className="footer__contact">
          <span>{t("footer.connect")}</span>
          <a href="tel:+919673535000">+91 96735 35000</a>
          <div className="footer__socials">
            <a href="https://www.instagram.com/krushikranti_agro_vet/" target="_blank" rel="noreferrer" aria-label={t("footer.instagram")}><Instagram size={17} /></a>
            <a href="https://www.facebook.com/KrushikrantiAgrovet" target="_blank" rel="noreferrer" aria-label={t("footer.facebook")}><Facebook size={17} /></a>
            <a href="https://wa.me/919673535000" target="_blank" rel="noreferrer" aria-label={t("footer.whatsapp")}><Phone size={16} /></a>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>{t("footer.copyright", { year: new Date().getFullYear() })}</span>
        <span>{t("footer.closing")} <Heart size={13} /></span>
        <a href="#home">{t("footer.backToTop")} <ArrowUpRight size={14} /></a>
      </div>
    </footer>
  );
}

export default function App() {
  const { t, i18n } = useTranslation();
  const [distributorOpen, setDistributorOpen] = useState(false);

  useEffect(() => {
    const revealElements = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const language = i18n.resolvedLanguage === "mr" ? "mr" : "en";
    document.documentElement.lang = language;
    document.title = t("meta.title");
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute("content", t("meta.description"));
  }, [i18n, t]);

  return (
    <>
      <Header onOpenDistributor={() => setDistributorOpen(true)} />
      <main>
        <Hero />
        <section className="promise">
          <div className="container promise__inner">
            <span><BadgeCheck size={19} /> {t("promise.stages")}</span>
            <i />
            <span><Milk size={19} /> {t("promise.dairy")}</span>
            <i />
            <span><Heart size={18} /> {t("promise.farmers")}</span>
          </div>
        </section>
        <Products />
        <ProductionSteps />
        <About />
        <Journal />
        <Contact />
      </main>
      <Footer />
      <DistributorApplication
        isOpen={distributorOpen}
        onClose={() => setDistributorOpen(false)}
      />
    </>
  );
}
