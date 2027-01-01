// Contact side drawer + FormSubmit AJAX submission
(() => {
    const drawer = document.getElementById('contact-drawer');
    const backdrop = document.querySelector('[data-drawer-backdrop]');
    const triggers = document.querySelectorAll('[data-open-contact]');
    const closeBtn = drawer?.querySelector('[data-close-contact]');
    const form = drawer?.querySelector('[data-contact-form]');
    const statusEl = drawer?.querySelector('[data-contact-status]');
    const submitBtn = form?.querySelector('.contact-submit');
    const phoneInput = form?.querySelector('[data-phone-mask]');
    const ENDPOINT = 'https://api.web3forms.com/submit';
    const ACCESS_KEY = '4ec25a4d-4fee-46cb-b338-3f2711f3546e';
    if (!drawer || !backdrop || !form) return;

    const MSG = {
        pt: {
            validation: 'Confira os campos destacados e tente novamente.',
            submitting: 'Enviando...',
            submit: 'Enviar',
            success: 'Mensagem enviada com sucesso. Vou responder em hello@vulpistudio.com.',
            error: 'Não foi possível enviar agora. Tente novamente ou escreva para hello@vulpistudio.com.',
            subject: 'Contato pelo site - Vulpi Studio'
        },
        en: {
            validation: 'Check the highlighted fields and try again.',
            submitting: 'Sending...',
            submit: 'Send',
            success: 'Message sent successfully. I’ll reply from hello@vulpistudio.com.',
            error: 'We couldn’t send it right now. Try again or write to hello@vulpistudio.com.',
            subject: 'Website inquiry - Vulpi Studio'
        }
    };

    const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'pt');
    let lastTrigger = null;

    function openDrawer(trigger) {
        lastTrigger = trigger || null;
        drawer.hidden = false;
        backdrop.hidden = false;
        document.body.classList.add('drawer-open');
        requestAnimationFrame(() => {
            drawer.classList.add('is-open');
            backdrop.classList.add('is-open');
        });
        setTimeout(() => drawer.querySelector('#contact-name')?.focus(), 220);
    }

    function closeDrawer() {
        closeSelect();
        drawer.classList.remove('is-open');
        backdrop.classList.remove('is-open');
        document.body.classList.remove('drawer-open');
        setTimeout(() => {
            if (!drawer.classList.contains('is-open')) {
                drawer.hidden = true;
                backdrop.hidden = true;
            }
        }, 480);
        lastTrigger?.focus();
    }

    triggers.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openDrawer(btn);
        });
    });

    closeBtn?.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    document.querySelectorAll('[data-scroll-top]').forEach((el) => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
        });
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (selectWrap?.classList.contains('is-open')) {
                closeSelect();
                selectTrigger?.focus();
            } else if (drawer.classList.contains('is-open')) {
                closeDrawer();
            }
        }
    });

    // Custom select dropdown
    const selectWrap = form.querySelector('[data-custom-select]');
    const selectInput = selectWrap?.querySelector('input[name="service"]');
    const selectTrigger = selectWrap?.querySelector('.select-trigger');
    const selectValueEl = selectWrap?.querySelector('.select-value');
    const selectMenu = selectWrap?.querySelector('.select-menu');
    const selectOptions = selectWrap ? [...selectWrap.querySelectorAll('[role="option"]')] : [];

    function openSelect() {
        if (!selectWrap || !selectMenu) return;
        selectMenu.hidden = false;
        selectTrigger?.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(() => selectWrap.classList.add('is-open'));
    }

    function closeSelect() {
        if (!selectWrap || !selectMenu) return;
        selectWrap.classList.remove('is-open');
        selectTrigger?.setAttribute('aria-expanded', 'false');
        setTimeout(() => {
            if (!selectWrap.classList.contains('is-open')) selectMenu.hidden = true;
        }, 220);
    }

    function chooseOption(opt) {
        if (!selectInput || !selectValueEl || !selectTrigger) return;
        selectInput.value = opt.dataset.value || '';
        selectValueEl.textContent = opt.textContent.trim();
        selectTrigger.classList.remove('is-placeholder');
        selectWrap?.classList.remove('is-invalid');
        selectOptions.forEach((o) => o.setAttribute('aria-selected', String(o === opt)));
        closeSelect();
        selectTrigger.focus();
    }

    selectTrigger?.addEventListener('click', () => {
        if (selectWrap?.classList.contains('is-open')) closeSelect();
        else openSelect();
    });

    selectOptions.forEach((opt) => {
        opt.addEventListener('click', () => chooseOption(opt));
        opt.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chooseOption(opt); }
        });
    });

    document.addEventListener('click', (e) => {
        if (selectWrap?.classList.contains('is-open') && !selectWrap.contains(e.target)) closeSelect();
    });

    // Keep selected label synced when language toggles
    document.querySelectorAll('.lang-toggle [data-lang]').forEach((b) => {
        b.addEventListener('click', () => {
            setTimeout(() => {
                const active = selectOptions.find((o) => o.getAttribute('aria-selected') === 'true');
                if (active && selectValueEl) selectValueEl.textContent = active.textContent.trim();
            }, 0);
        });
    });

    // Brazilian phone mask: (00) 0000-0000 or (00) 00000-0000
    phoneInput?.addEventListener('input', () => {
        const d = phoneInput.value.replace(/\D/g, '').slice(0, 11);
        let out = d;
        if (d.length > 6) out = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
        else if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
        else if (d.length > 0) out = `(${d}`;
        phoneInput.value = out;
    });

    function setStatus(type, text) {
        if (!statusEl) return;
        statusEl.textContent = text;
        statusEl.className = 'form-status' + (type ? ' is-' + type : '');
    }

    function setSubmitLabel(text) {
        const span = submitBtn?.querySelector('.btn-text');
        if (span) {
            span.textContent = text;
            span.setAttribute('data-text', text);
        }
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const m = MSG[lang()];
        form.classList.add('was-validated');

        const serviceMissing = selectInput && !selectInput.value;
        selectWrap?.classList.toggle('is-invalid', Boolean(serviceMissing));

        if (!form.checkValidity() || serviceMissing) {
            setStatus('error', m.validation);
            (form.querySelector(':invalid') || selectTrigger)?.focus();
            return;
        }

        const data = new FormData(form);
        if (String(data.get('_honey') || '').trim()) return;
        data.delete('_honey');
        data.delete('_template');
        data.delete('_captcha');
        data.delete('_replyto');
        data.delete('_subject');
        data.delete('_url');
        data.set('access_key', ACCESS_KEY);
        data.set('subject', m.subject);
        data.set('from_name', 'Vulpi Studio');
        data.set('page_url', window.location.href.split('#')[0]);

        setStatus('', m.submitting);
        if (submitBtn) submitBtn.disabled = true;
        setSubmitLabel(m.submitting);

        try {
            const res = await fetch(ENDPOINT, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: data
            });
            const payload = await res.json().catch(() => null);
            if (!res.ok || !payload?.success) throw new Error(payload?.message || 'HTTP ' + res.status);
            form.reset();
            form.classList.remove('was-validated');
            if (selectInput && selectValueEl && selectTrigger) {
                selectInput.value = '';
                selectValueEl.textContent = lang() === 'en' ? 'Select a service' : 'Selecione um serviço';
                selectTrigger.classList.add('is-placeholder');
                selectOptions.forEach((o) => o.removeAttribute('aria-selected'));
            }
            setStatus('success', m.success);
        } catch {
            setStatus('error', m.error);
        } finally {
            if (submitBtn) submitBtn.disabled = false;
            setSubmitLabel(MSG[lang()].submit);
        }
    });
})();
