import "./darkapi-offer.css";

export default function DarkApiOffer() {
  return (
    <section id="darkapi" className="darkapi-offer" aria-labelledby="darkapi-title">
      <div className="darkapi-card">
        <img className="darkapi-image" src="./images/darkapi-preview.jpg" width="900" height="600" alt="" loading="lazy" decoding="async" />
        <div className="darkapi-content">
          <p className="darkapi-provider">Партнёрское предложение DarkAPI</p>
          <h2 id="darkapi-title">1 млн токенов для ИИ через API</h2>
          <p>Код доступа DarkAPI пополняет баланс на 1 миллион токенов для работы с моделями GPT и Claude через API. Стоимость кода и условия покупки уточняйте у Tooken Club.</p>
          <p>Подходит для Codex App и CLI, Claude Code, Cursor и VS Code.</p>
          <div className="darkapi-actions">
            <a className="darkapi-order" href="https://tooken.club/contacts" target="_blank" rel="noopener noreferrer">Уточнить покупку промокода ↗</a>
            <a className="darkapi-link" href="https://tooken.club/models" target="_blank" rel="noopener noreferrer">Тарифы моделей ↗</a>
            <a className="darkapi-link" href="https://darkapi.shop/" target="_blank" rel="noopener noreferrer">Активировать промокод ↗</a>
          </div>
          <details className="darkapi-details">
            <summary>Как подключиться после покупки</summary>
            <ol>
              <li>Активируйте полученный промокод на сайте DarkAPI.</li>
              <li>Создайте API-ключ в кабинете и добавьте его в настройки выбранного инструмента по инструкции.</li>
            </ol>
            <a className="darkapi-link" href="https://telegra.ph/DarkAPI--korotkij-gid-dlya-klientov-09-23" target="_blank" rel="noopener noreferrer">Инструкция DarkAPI ↗</a>
          </details>
        </div>
      </div>
    </section>
  );
}
