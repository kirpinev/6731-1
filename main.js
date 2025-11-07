const app = document.getElementById('app');

function sendAnalyticsEvent(gaEvent, ymEvent) {
  // Google Analytics
  if (typeof window.gtag === 'function') {
    window.gtag('event', gaEvent);
  }
  // Yandex Metrika
  if (typeof window.ym === 'function') {
    window.ym(96171108, 'reachGoal', ymEvent);
  }
}

function renderLanding() {
  // Отправляем событие просмотра экрана только один раз за сессию
  if (!sessionStorage.getItem('landingViewed')) {
    sendAnalyticsEvent('6731_page_view_var1', '6731_page_view_var1');
    sessionStorage.setItem('landingViewed', '1');
  }
  // Если уже была заглушка, не показываем лендинг
  if (localStorage.getItem('placeholderShown') === '1') {
    renderPlaceholder();
    return;
  }
  app.innerHTML = `
    <div class="landing">
      <div class="landing__hero">
        <img src="img/Image.png" alt="Календарь и символ рубля" class="landing__hero-img" />
      </div>
      <div class="landing__content">
        <div class="landing__title">Упростите регулярные платежи</div>
        <div class="landing__desc">
          Настройте автоплатежи за ЖКУ, связь, интернет, налоги или подписки - и больше не пропускайте оплату
        </div>
        <ul class="landing__list">
          <li>
            <img src="img/IconElementView.png" class="landing__list-icon" alt="Календарь" />
            <div class="landing__list-text">
              <span class="landing__list-title">Любые регулярные платежи -</span>
              <span class="landing__list-desc">под контролем</span>
            </div>
          </li>
          <li>
            <img src="img/clock.svg" class="landing__list-icon" alt="Часы" />
            <div class="landing__list-text">
              <span class="landing__list-title">Уведомим о каждом списании</span>
              <span class="landing__list-desc">заранее</span>
            </div>
          </li>
          <li>
            <img src="img/Icon.png" class="landing__list-icon" alt="Рубль" />
            <div class="landing__list-text">
              <span class="landing__list-title">Без комиссии и просрочек</span>
            </div>
          </li>
        </ul>
      </div>
      <button class="landing__button" id="sendBtn">Подключить автоплатеж</button>
    </div>
  `;
  document.getElementById('sendBtn').onclick = () => {
    localStorage.setItem('placeholderShown', '1');
    renderPlaceholder();
    // Очищаем историю, чтобы нельзя было вернуться назад
    history.replaceState(null, '', location.href);
  };
}

function renderPlaceholder() {
  // Отправляем событие просмотра финальной страницы только один раз за сессию
  if (!sessionStorage.getItem('endPageViewed')) {
    sendAnalyticsEvent('6731_end_page_view_var1', '6731_end_page_view_var1');
    sessionStorage.setItem('endPageViewed', '1');
  }
  app.innerHTML = `
    <div class="placeholder">
      <img src="img/moai.png" alt="Moai" class="placeholder__img" />
      <div class="placeholder__title">Только тссс</div>
      <div class="placeholder__desc">
        Вы поучаствовали в очень важном исследовании, которое поможет улучшить продукт. Вы – наш герой!
        <br>Продукта не существует
      </div>
    </div>
  `;
  // Очищаем историю, чтобы нельзя было вернуться назад
  history.replaceState(null, '', location.href);
}

renderLanding(); 