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
    sendAnalyticsEvent('5231_page_view_zkd_var1', '5231_page_view_zkd_var1');
    sessionStorage.setItem('landingViewed', '1');
  }
  // Если уже была заглушка, не показываем лендинг
  if (localStorage.getItem('placeholderShown') === '1') {
    renderPlaceholder();
    return;
  }
  app.innerHTML = `
    <div class="landing">
      <img src="img/calendar.png" alt="Календарь" class="landing__img" />
      <div class="landing__content">
        <div class="landing__title">Зарплата каждый день</div>
        <div class="landing__desc">
          Получать заработанные деньги теперь можно хоть каждый день — не нужно ждать зарплату или аванс
        </div>
        <ul class="landing__list">
          <li><img src="img/rub-flag.svg" class="landing__list-icon" alt="Рубль" />Взять деньги можно в счёт будущей зарплаты</li>
          <li><img src="img/clock.svg" class="landing__list-icon" alt="Часы" />Получить заработанные деньги можно столько раз, сколько хотите</li>
          <li><img src="img/percent.svg" class="landing__list-icon" alt="0%" />Не нужно платить проценты — это не кредит и не заём</li>
          <li><img src="img/credit.svg" class="landing__list-icon" alt="Кредитная история" />Сервис не испортит кредитную историю</li>
        </ul>
        <div class="landing__params">
          <div class="landing__params-title">Параметры подключения</div>
          <div class="landing__params-list">
            <div>
              <div class="landing__param-label">Куда подключить сервис</div>
              <div class="landing__param-value">Зарплатный счёт</div>
            </div>
            <div>
              <div class="landing__param-label">Стоимость сервиса</div>
              <div class="landing__param-value">Бесплатно, если не пользоваться</div>
            </div>
            <div>
              <div class="landing__param-label">Первое использование</div>
              <div class="landing__param-value">0 ₽</div>
            </div>
            <div>
              <div class="landing__param-label">Каждое использование</div>
              <div class="landing__param-value">249 ₽ за каждый раз</div>
            </div>
          </div>
        </div>
        <div class="landing__docs">
          Нажимая «Отправить заявку» и вводя секретный код, вы даёте своё согласие с условиями и подписываете документы.<br>
          Услуга предоставляется партнёром ООО «ДВ».
        </div>
        <button class="landing__button" id="sendBtn">Отправить заявку</button>
      </div>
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
    sendAnalyticsEvent('5231_end_page_view_zkd_var1', '5231_end_page_view_zkd_var1');
    sessionStorage.setItem('endPageViewed', '1');
  }
  app.innerHTML = `
    <div class="placeholder">
      <img src="img/moai.png" alt="Moai" class="placeholder__img" />
      <div class="placeholder__title">Только тссс</div>
      <div class="placeholder__desc">
        Вы поучаствовали в очень важном исследовании, которое поможет улучшить продукт. Вы – наш герой!
      </div>
    </div>
  `;
  // Очищаем историю, чтобы нельзя было вернуться назад
  history.replaceState(null, '', location.href);
}

renderLanding(); 