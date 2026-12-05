/**
 * LP AMIL SAÚDE - SCRIPT OTIMIZADO PARA CONVERSÃO
 * Corretora Elray Seguros | Contato (11) 95328-7571
 */

document.addEventListener('DOMContentLoaded', () => {

                              /* ========================================================
         1. ATUALIZAÇÃO AUTOMÁTICA DO MÊS CORRENTE (URGÊNCIA)
         ======================================================== */
                              const currentMonthSpan = document.getElementById('current-month');
      if (currentMonthSpan) {
                const meses = [
                              'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
                              'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
                          ];
                const mesAtual = meses[new Date().getMonth()];
                currentMonthSpan.textContent = mesAtual;
      }

                              /* ========================================================
         2. CONTROLE DE MENU MOBILE
         ======================================================== */
                              const mobileBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      const menuIcon = document.getElementById('menu-icon');
      const mobileLinks = document.querySelectorAll('.mobile-link');

                              if (mobileBtn && mobileMenu) {
                                        mobileBtn.addEventListener('click', () => {
                                                      const isHidden = mobileMenu.classList.toggle('hidden');
                                                      if (isHidden) {
                                  menuIcon.classList.replace('ph-x', 'ph-list');
                                                      } else {
                                                                        menuIcon.classList.replace('ph-list', 'ph-x');
                                                      }
                                        });

          mobileLinks.forEach(link => {
                        link.addEventListener('click', () => {
                                          mobileMenu.classList.add('hidden');
                                          menuIcon.classList.replace('ph-x', 'ph-list');
                        });
          });
                              }

                              /* ========================================================
         3. HEADER DINÂMICO AO ROLAR
         ======================================================== */
                              const header = document.getElementById('main-header');
      window.addEventListener('scroll', () => {
                if (window.scrollY > 20) {
                              header.classList.add('shadow-md');
                } else {
                              header.classList.remove('shadow-md');
                }
      });

                              /* ========================================================
         4. CARROSSEL DE HOSPITAIS E LABORATÓRIOS (SLIDER)
         ======================================================== */
                              const carousel = document.getElementById('hospitals-carousel');
      const prevBtn = document.getElementById('carousel-prev-btn');
      const nextBtn = document.getElementById('carousel-next-btn');

                              if (carousel && prevBtn && nextBtn) {
                                        const scrollAmount = 320;

          nextBtn.addEventListener('click', () => {
                        carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
          });

          prevBtn.addEventListener('click', () => {
                        carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
          });
                              }

                              /* ========================================================
         5. ACCORDION FAQ ESTRATÉGICO
         ======================================================== */
                              const faqItems = document.querySelectorAll('.faq-item');
      faqItems.forEach(item => {
                const btn = item.querySelector('.faq-btn');
                const body = item.querySelector('.faq-body');

                               btn.addEventListener('click', () => {
                                             const isActive = item.classList.contains('active');

                                                                // Fechar outros itens
                                                                faqItems.forEach(other => {
                                                                                  other.classList.remove('active');
                                                                                  other.querySelector('.faq-body').classList.add('hidden');
                                                                });

                                                                if (!isActive) {
                                                                                  item.classList.add('active');
                                                                                  body.classList.remove('hidden');
                                                                }
                               });
      });

                              /* ========================================================
         6. MÁSCARA AUTOMÁTICA DE WHATSAPP
         ======================================================== */
                              const telInput = document.getElementById('form-telefone');
      if (telInput) {
                telInput.addEventListener('input', (e) => {
                              let v = e.target.value.replace(/\D/g, '');
                              if (v.length > 11) v = v.substring(0, 11);

                                                      if (v.length > 10) {
                                                                        e.target.value = `(${v.substring(0, 2)}) ${v.substring(2, 7)}-${v.substring(7, 11)}`;
                                                      } else if (v.length > 6) {
                                                                        e.target.value = `(${v.substring(0, 2)}) ${v.substring(2, 6)}-${v.substring(6)}`;
                                                      } else if (v.length > 2) {
                                                                        e.target.value = `(${v.substring(0, 2)}) ${v.substring(2)}`;
                                                      } else if (v.length > 0) {
                                                                        e.target.value = `(${v}`;
                                                      } else {
                                                                        e.target.value = '';
                                                      }
                });
      }

                              /* ========================================================
         7. ENVIO DO FORMULÁRIO ENXUTO (3 CAMPOS) -> WHATSAPP
         ======================================================== */
                              const form = document.getElementById('hero-lead-form');
      if (form) {
                form.addEventListener('submit', (e) => {
                              e.preventDefault();

                                                  const formData = new FormData(form);
                              const nome = (formData.get('nome') || '').trim();
                              const telefone = (formData.get('telefone') || '').trim();
                              const cnpj = formData.get('cnpj') || 'Não informado';

                                                  // Mensagem formatada e profissional para o corretor da Elray Seguros
                                                  const whatsappText = `*COTAÇÃO AMIL SAÚDE - ATÉ 40% OFF*%0A%0A` +
                                                                    `*Nome:* ${encodeURIComponent(nome)}%0A` +
                                                                    `*WhatsApp:* ${encodeURIComponent(telefone)}%0A` +
                                                                    `*Possui CNPJ/MEI:* ${encodeURIComponent(cnpj)}%0A%0A` +
                                                                    `_Olá! Gostaria de receber a tabela de preços atualizada com até 40% de desconto._`;

                                                  const targetUrl = `https://wa.me/5511953287571?text=${whatsappText}`;

                                                  const submitBtn = form.querySelector('button[type="submit"]');
                              const originalText = submitBtn.innerHTML;

                                                  submitBtn.innerHTML = `<i class="ph-bold ph-spinner animate-spin text-xl"></i><span>Abrindo WhatsApp Oficial...</span>`;
                              submitBtn.disabled = true;

                                                  setTimeout(() => {
                                                                    window.open(targetUrl, '_blank');
                                                                    form.reset();
                                                                    submitBtn.innerHTML = originalText;
                                                                    submitBtn.disabled = false;
                                                  }, 600);
                });
      }

                              /* ========================================================
         8. GESTÃO DE COOKIES & LGPD
         ======================================================== */
                              const cookieBanner = document.getElementById('cookie-banner');
      const btnAcceptCookies = document.getElementById('btn-accept-cookies');
      const btnCloseCookie = document.getElementById('btn-close-cookie');
      const btnCookiesMore = document.getElementById('btn-cookies-more');
      const btnOpenCookies = document.getElementById('btn-open-cookies');

                              const STORAGE_KEY = 'amil_clean_cookies_consent_v2';

                              if (!localStorage.getItem(STORAGE_KEY) && cookieBanner) {
                                        setTimeout(() => {
                                                      cookieBanner.classList.remove('hidden');
                                        }, 1200);
                              }

                              if (btnAcceptCookies) {
                                        btnAcceptCookies.addEventListener('click', () => {
                                                      localStorage.setItem(STORAGE_KEY, 'true');
                                                      cookieBanner.classList.add('hidden');
                                        });
                              }

                              if (btnCloseCookie) {
                                        btnCloseCookie.addEventListener('click', () => {
                                                      cookieBanner.classList.add('hidden');
                                        });
                              }

                              /* ========================================================
         9. MODAL DE PRIVACIDADE & LGPD
         ======================================================== */
                              const privacyModal = document.getElementById('privacy-modal');
      const btnOpenPrivacy = document.getElementById('btn-open-privacy');
      const btnClosePrivacy = document.getElementById('btn-close-privacy');
      const btnConfirmPrivacy = document.getElementById('btn-confirm-privacy');

                              function openModal() {
                                        if (privacyModal) {
                                                      privacyModal.classList.remove('hidden');
                                                      privacyModal.classList.add('flex');
                                                      document.body.style.overflow = 'hidden';
                                        }
                              }

                              function closeModal() {
                                        if (privacyModal) {
                                                      privacyModal.classList.add('hidden');
                                                      privacyModal.classList.remove('flex');
                                                      document.body.style.overflow = '';
                                        }
                              }

                              if (btnOpenPrivacy) btnOpenPrivacy.addEventListener('click', openModal);
      if (btnCookiesMore) btnCookiesMore.addEventListener('click', openModal);
      if (btnOpenCookies) btnOpenCookies.addEventListener('click', openModal);

                              if (btnClosePrivacy) btnClosePrivacy.addEventListener('click', closeModal);
      if (btnConfirmPrivacy) btnConfirmPrivacy.addEventListener('click', closeModal);

                              if (privacyModal) {
                                        privacyModal.addEventListener('click', (e) => {
                                                      if (e.target === privacyModal) closeModal();
                                        });
                              }

                              document.addEventListener('keydown', (e) => {
                                        if (e.key === 'Escape') closeModal();
                              });

});
