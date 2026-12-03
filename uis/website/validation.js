(() => {
  'use strict';

  const form = document.querySelector('#talent-form');
  if (!form) return;

  const MAX_COMMENTS_LENGTH = 500;

  const ALLOWED_COUNTRIES = new Set(['Spain', 'United States', 'Other']);
  const ALLOWED_SECTORS = new Set([
    'Technology',
    'Retail',
    'Financial Services',
    'Consulting',
    'Other',
  ]);
  const ALLOWED_ENGLISH_LEVELS = new Set([
    'Basic',
    'Intermediate',
    'Advanced',
    'Native',
  ]);
  const ALLOWED_AVAILABILITY = new Set([
    'Immediate',
    '1 month',
    '2-3 months',
    'Just exploring',
  ]);

  const DOMAIN_LABEL_REGEX =
    /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i;

  const COMPANY_INQUIRY_PATTERN =
    /\b(hire|hiring|headhunting|outsourcing|corporate training|training services|looking for talent|contratar|servicios de formaci[oó]n|empresa)\b/i;

  const fields = {
    fullName: document.querySelector('#full-name'),
    email: document.querySelector('#email'),
    phone: document.querySelector('#phone'),
    country: document.querySelector('#country'),
    experience: document.querySelector('#experience'),
    sector: document.querySelector('#sector'),
    englishLevel: document.querySelector('#english-level'),
    availabilityGroup: document.querySelector('#availability-group'),
    availabilityRadios: Array.from(
      form.querySelectorAll('input[name="availability"]')
    ),
    linkedin: document.querySelector('#linkedin'),
    comments: document.querySelector('#comments'),
    dataPolicy: document.querySelector('#data-policy'),
    dataPolicyBox: document.querySelector('#data-policy-box'),
  };

  const errors = {
    fullName: document.querySelector('#full-name-error'),
    email: document.querySelector('#email-error'),
    phone: document.querySelector('#phone-error'),
    country: document.querySelector('#country-error'),
    experience: document.querySelector('#experience-error'),
    sector: document.querySelector('#sector-error'),
    englishLevel: document.querySelector('#english-level-error'),
    availability: document.querySelector('#availability-error'),
    linkedin: document.querySelector('#linkedin-error'),
    comments: document.querySelector('#comments-error'),
    dataPolicy: document.querySelector('#data-policy-error'),
  };

  const commentsCounter = document.querySelector('#comments-counter');
  const companyInquiryNotice = document.querySelector('#company-inquiry-notice');
  const formErrorSummary = document.querySelector('#form-error-summary');
  const formSuccess = document.querySelector('#form-success');
  const clearBtn = document.querySelector('#clear-form-btn');
  const submitBtn = document.querySelector('#submit-form-btn');

  const INPUT_NEUTRAL_CLASSES = ['border-slate-500', 'bg-white'];
  const INPUT_ERROR_CLASSES = ['border-red-600', 'bg-red-50/40'];
  const INPUT_VALID_CLASSES = ['border-emerald-600', 'bg-emerald-50/30'];

  const setControlVisualState = (el, state) => {
    if (!el) return;
    el.classList.remove(
      ...INPUT_NEUTRAL_CLASSES,
      ...INPUT_ERROR_CLASSES,
      ...INPUT_VALID_CLASSES
    );
    if (state === 'error') {
      el.classList.add(...INPUT_ERROR_CLASSES);
      el.setAttribute('aria-invalid', 'true');
    } else if (state === 'valid') {
      el.classList.add(...INPUT_VALID_CLASSES);
      el.setAttribute('aria-invalid', 'false');
    } else {
      el.classList.add(...INPUT_NEUTRAL_CLASSES);
      el.removeAttribute('aria-invalid');
    }
  };

  const setBoxVisualState = (boxEl, state, neutralBgClass = null) => {
    if (!boxEl) return;
    boxEl.classList.remove(
      'border-slate-500',
      'border-red-600',
      'bg-red-50/30',
      'border-emerald-600',
      'bg-emerald-50/30'
    );
    if (neutralBgClass) {
      boxEl.classList.remove(neutralBgClass);
    }

    if (state === 'error') {
      boxEl.classList.add('border-red-600', 'bg-red-50/30');
    } else if (state === 'valid') {
      boxEl.classList.add('border-emerald-600', 'bg-emerald-50/30');
    } else {
      boxEl.classList.add('border-slate-500');
      if (neutralBgClass) {
        boxEl.classList.add(neutralBgClass);
      }
    }
  };

  const setErrorText = (errorEl, message) => {
    if (!errorEl) return;
    if (message) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    } else {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  };

  const refreshLiveBanners = ({ hideSuccess = false } = {}) => {
    if (
      hideSuccess &&
      formSuccess &&
      !formSuccess.classList.contains('hidden')
    ) {
      formSuccess.classList.add('hidden');
    }

    if (formErrorSummary && !formErrorSummary.classList.contains('hidden')) {
      const remainingErrors = Object.values(errors).filter(
        (el) => el && !el.classList.contains('hidden') && el.textContent.trim() !== ''
      ).length;

      if (remainingErrors === 0) {
        formErrorSummary.textContent = '';
        formErrorSummary.classList.add('hidden');
      } else {
        const nextMessage = `Please review and fix the ${remainingErrors} highlighted ${remainingErrors === 1 ? 'field' : 'fields'} before submitting your application.`;
        if (formErrorSummary.textContent !== nextMessage) {
          formErrorSummary.textContent = nextMessage;
        }
      }
    }
  };

  const updateCommentsCounter = () => {
    if (!fields.comments || !commentsCounter) return;
    const len = fields.comments.value.length;
    const remaining = MAX_COMMENTS_LENGTH - len;
    commentsCounter.textContent =
      remaining < 0
        ? `${len} / ${MAX_COMMENTS_LENGTH} characters (${Math.abs(remaining)} over limit)`
        : `${len} / ${MAX_COMMENTS_LENGTH} characters (${remaining} remaining)`;
    commentsCounter.classList.remove('text-slate-700', 'text-red-700');
    commentsCounter.classList.add(
      remaining < 0 ? 'text-red-700' : 'text-slate-700'
    );

    if (companyInquiryNotice) {
      const mentionsCompanyService = COMPANY_INQUIRY_PATTERN.test(
        fields.comments.value
      );
      companyInquiryNotice.classList.toggle('hidden', !mentionsCompanyService);
    }
  };

  const validators = {
    fullName() {
      const value = fields.fullName.value.trim();
      const words = value.split(/\s+/).filter(Boolean);
      const hasAtLeastTwoWords =
        words.length >= 2 &&
        words.every(
          (word) => /\p{L}/u.test(word) && /^[\p{L}\p{M}'’.\-]+$/u.test(word)
        );

      if (!hasAtLeastTwoWords) {
        setControlVisualState(fields.fullName, 'error');
        setErrorText(
          errors.fullName,
          'Name must contain at least first and last name'
        );
        return false;
      }

      setControlVisualState(fields.fullName, 'valid');
      setErrorText(errors.fullName, '');
      return true;
    },

    email() {
      const value = fields.email.value.trim();
      const parts = value.split('@');
      const localPart = parts[0] || '';
      const domainPart = parts[1] || '';
      const valid =
        parts.length === 2 &&
        localPart.length > 0 &&
        localPart.length <= 64 &&
        !/\s/.test(localPart) &&
        !localPart.startsWith('.') &&
        !localPart.endsWith('.') &&
        !localPart.includes('..') &&
        DOMAIN_LABEL_REGEX.test(domainPart);

      if (!valid) {
        setControlVisualState(fields.email, 'error');
        setErrorText(
          errors.email,
          'Enter a valid email (example: name@company.com)'
        );
        return false;
      }

      setControlVisualState(fields.email, 'valid');
      setErrorText(errors.email, '');
      return true;
    },

    phone() {
      const value = fields.phone.value.trim();
      const phoneStructureRegex =
        /^\+[1-9]\d{0,2}(?:[\s-]?\(\d{1,4}\)[\s-]?\d+(?:[\s-]\d+)*|(?:[\s-]\d+)+|\d+)$/;
      const digitsOnly = value.replace(/\D/g, '');
      const valid =
        value.length <= 25 &&
        digitsOnly.length >= 8 &&
        digitsOnly.length <= 15 &&
        phoneStructureRegex.test(value);

      if (!valid) {
        setControlVisualState(fields.phone, 'error');
        setErrorText(
          errors.phone,
          'Phone must include country code (example: +34 612 345 678)'
        );
        return false;
      }

      setControlVisualState(fields.phone, 'valid');
      setErrorText(errors.phone, '');
      return true;
    },

    country() {
      const value = fields.country.value;
      if (!ALLOWED_COUNTRIES.has(value)) {
        setControlVisualState(fields.country, 'error');
        setErrorText(errors.country, 'Select your country of residence');
        return false;
      }

      setControlVisualState(fields.country, 'valid');
      setErrorText(errors.country, '');
      return true;
    },

    experience() {
      const raw = fields.experience.value.trim();
      const badInput = Boolean(fields.experience.validity?.badInput);
      const isWholeInteger = /^\d+$/.test(raw);
      const parsed = isWholeInteger ? Number.parseInt(raw, 10) : Number.NaN;
      const isValidNumber =
        !badInput &&
        isWholeInteger &&
        Number.isInteger(parsed) &&
        parsed >= 0 &&
        parsed <= 50;

      if (!isValidNumber) {
        setControlVisualState(fields.experience, 'error');
        setErrorText(
          errors.experience,
          'Years of experience must be between 0 and 50'
        );
        return false;
      }

      setControlVisualState(fields.experience, 'valid');
      setErrorText(errors.experience, '');
      return true;
    },

    sector() {
      const value = fields.sector.value;
      if (!ALLOWED_SECTORS.has(value)) {
        setControlVisualState(fields.sector, 'error');
        setErrorText(errors.sector, 'Select your sector of interest');
        return false;
      }

      setControlVisualState(fields.sector, 'valid');
      setErrorText(errors.sector, '');
      return true;
    },

    englishLevel() {
      const value = fields.englishLevel.value;
      if (!ALLOWED_ENGLISH_LEVELS.has(value)) {
        setControlVisualState(fields.englishLevel, 'error');
        setErrorText(errors.englishLevel, 'Indicate your English level');
        return false;
      }

      setControlVisualState(fields.englishLevel, 'valid');
      setErrorText(errors.englishLevel, '');
      return true;
    },

    availability() {
      const selected = fields.availabilityRadios.find((radio) => radio.checked);
      const valid = Boolean(selected && ALLOWED_AVAILABILITY.has(selected.value));

      if (!valid) {
        setBoxVisualState(fields.availabilityGroup, 'error');
        fields.availabilityRadios.forEach((radio) =>
          radio.setAttribute('aria-invalid', 'true')
        );
        setErrorText(errors.availability, 'Select your availability');
        return false;
      }

      setBoxVisualState(fields.availabilityGroup, 'valid');
      fields.availabilityRadios.forEach((radio) =>
        radio.setAttribute('aria-invalid', 'false')
      );
      setErrorText(errors.availability, '');
      return true;
    },

    linkedin() {
      const value = fields.linkedin.value.trim();
      if (value === '') {
        setControlVisualState(fields.linkedin, 'neutral');
        setErrorText(errors.linkedin, '');
        return true;
      }

      let valid = false;
      if (/^https?:\/\//i.test(value)) {
        try {
          const parsedUrl = new URL(value);
          valid =
            (parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:') &&
            DOMAIN_LABEL_REGEX.test(parsedUrl.hostname);
        } catch {
          valid = false;
        }
      }

      if (!valid) {
        setControlVisualState(fields.linkedin, 'error');
        setErrorText(
          errors.linkedin,
          'If you include LinkedIn, it must be a valid URL'
        );
        return false;
      }

      setControlVisualState(fields.linkedin, 'valid');
      setErrorText(errors.linkedin, '');
      return true;
    },

    comments() {
      updateCommentsCounter();
      const value = fields.comments.value;
      const remaining = MAX_COMMENTS_LENGTH - value.length;

      if (remaining < 0) {
        setControlVisualState(fields.comments, 'error');
        setErrorText(
          errors.comments,
          `Comments cannot exceed 500 characters (${remaining} remaining)`
        );
        return false;
      }

      setControlVisualState(
        fields.comments,
        value.trim().length > 0 ? 'valid' : 'neutral'
      );
      setErrorText(errors.comments, '');
      return true;
    },

    dataPolicy() {
      if (!fields.dataPolicy.checked) {
        fields.dataPolicy.setAttribute('aria-invalid', 'true');
        setBoxVisualState(fields.dataPolicyBox, 'error', 'bg-slate-50');
        setErrorText(
          errors.dataPolicy,
          'You must accept the data processing policy to continue'
        );
        return false;
      }

      fields.dataPolicy.setAttribute('aria-invalid', 'false');
      setBoxVisualState(fields.dataPolicyBox, 'valid', 'bg-slate-50');
      setErrorText(errors.dataPolicy, '');
      return true;
    },
  };

  // Real-time validation bindings (input + blur / change)
  const textControls = [
    ['fullName', fields.fullName],
    ['email', fields.email],
    ['phone', fields.phone],
    ['experience', fields.experience],
    ['linkedin', fields.linkedin],
    ['comments', fields.comments],
  ];

  textControls.forEach(([key, el]) => {
    if (!el) return;
    el.addEventListener('input', () => {
      if (key === 'comments') {
        validators.comments();
      } else if (
        el.hasAttribute('aria-invalid') ||
        el.value.trim().length > 0 ||
        Boolean(el.validity?.badInput)
      ) {
        validators[key]();
      }
      refreshLiveBanners({ hideSuccess: true });
    });

    el.addEventListener('blur', (event) => {
      if (
        event.relatedTarget === clearBtn ||
        event.relatedTarget === submitBtn
      ) {
        return;
      }
      validators[key]();
      refreshLiveBanners({ hideSuccess: false });
    });
  });

  const selectControls = [
    ['country', fields.country],
    ['sector', fields.sector],
    ['englishLevel', fields.englishLevel],
  ];

  selectControls.forEach(([key, el]) => {
    if (!el) return;
    el.addEventListener('change', () => {
      validators[key]();
      refreshLiveBanners({ hideSuccess: true });
    });
    el.addEventListener('blur', (event) => {
      if (
        event.relatedTarget === clearBtn ||
        event.relatedTarget === submitBtn
      ) {
        return;
      }
      validators[key]();
      refreshLiveBanners({ hideSuccess: false });
    });
  });

  fields.availabilityRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      validators.availability();
      refreshLiveBanners({ hideSuccess: true });
    });
  });

  if (fields.dataPolicy) {
    fields.dataPolicy.addEventListener('change', () => {
      validators.dataPolicy();
      refreshLiveBanners({ hideSuccess: true });
    });
  }

  // Form submit handling
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const validationOrder = [
      ['fullName', fields.fullName],
      ['email', fields.email],
      ['phone', fields.phone],
      ['country', fields.country],
      ['experience', fields.experience],
      ['sector', fields.sector],
      ['englishLevel', fields.englishLevel],
      ['availability', fields.availabilityRadios[0]],
      ['linkedin', fields.linkedin],
      ['comments', fields.comments],
      ['dataPolicy', fields.dataPolicy],
    ];

    let firstInvalidTarget = null;
    let errorCount = 0;

    validationOrder.forEach(([key, focusEl]) => {
      const isValid = validators[key]();
      if (!isValid) {
        errorCount += 1;
        if (!firstInvalidTarget && focusEl) {
          firstInvalidTarget = focusEl;
        }
      }
    });

    if (errorCount > 0) {
      if (formSuccess) {
        formSuccess.classList.add('hidden');
      }
      if (formErrorSummary) {
        formErrorSummary.textContent = `Please review and fix the ${errorCount} highlighted ${errorCount === 1 ? 'field' : 'fields'} before submitting your application.`;
        formErrorSummary.classList.remove('hidden');
      }
      if (firstInvalidTarget) {
        firstInvalidTarget.focus();
      }
      return;
    }

    if (formErrorSummary) {
      formErrorSummary.textContent = '';
      formErrorSummary.classList.add('hidden');
    }

    if (formSuccess) {
      formSuccess.classList.remove('hidden');
      formSuccess.focus();
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // Secondary Clear Form button
  const resetFormState = () => {
    form.reset();

    [
      fields.fullName,
      fields.email,
      fields.phone,
      fields.country,
      fields.experience,
      fields.sector,
      fields.englishLevel,
      fields.linkedin,
      fields.comments,
    ].forEach((el) => setControlVisualState(el, 'neutral'));

    setBoxVisualState(fields.availabilityGroup, 'neutral');
    fields.availabilityRadios.forEach((radio) =>
      radio.removeAttribute('aria-invalid')
    );

    if (fields.dataPolicy) {
      fields.dataPolicy.removeAttribute('aria-invalid');
    }
    setBoxVisualState(fields.dataPolicyBox, 'neutral', 'bg-slate-50');

    Object.values(errors).forEach((errorEl) => setErrorText(errorEl, ''));

    if (formErrorSummary) {
      formErrorSummary.textContent = '';
      formErrorSummary.classList.add('hidden');
    }

    if (formSuccess) {
      formSuccess.classList.add('hidden');
    }

    updateCommentsCounter();
    if (fields.fullName) {
      fields.fullName.focus();
    }
  };

  if (clearBtn) {
    clearBtn.addEventListener('click', resetFormState);
  }

  updateCommentsCounter();
})();
