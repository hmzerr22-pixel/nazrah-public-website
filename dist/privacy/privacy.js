(() => {
  'use strict';
  const languageLinks = [...document.querySelectorAll('[data-language]')];
  function showLanguage(language) {
    const selected = language === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = selected;
    document.documentElement.dir = selected === 'ar' ? 'rtl' : 'ltr';
    document.body.dataset.language = selected;
    document.querySelectorAll('[data-policy-language]').forEach(article => {
      article.hidden = article.dataset.policyLanguage !== selected;
    });
    document.querySelectorAll('[data-hero-language]').forEach(element => {
      element.hidden = element.dataset.heroLanguage !== selected;
    });
    languageLinks.forEach(link => {
      if (link.dataset.language === selected) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    document.title = selected === 'ar' ? 'سياسة الخصوصية | NAZRAH / نظرة' : 'Privacy Policy | NAZRAH / نظرة';
  }
  function fromHash() {
    if (/^#ar(?:-|$)/.test(location.hash)) return 'ar';
    if (/^#en(?:-|$)/.test(location.hash)) return 'en';
    return document.body.dataset.language || 'en';
  }
  languageLinks.forEach(link => link.addEventListener('click', () => showLanguage(link.dataset.language)));
  addEventListener('hashchange', () => showLanguage(fromHash()));
  showLanguage(fromHash());
})();
