import './styles.scss'

const EmployerGetStarted = () => {
  return (
    <section className="employer-get-started">
      <h1 className="employer-get-started__title">Добро пожаловать!</h1>
      <p className="employer-get-started__description">
        Чтобы начать публиковать вакансии, выполните несколько простых шагов.
      </p>
      <div className="employer-get-started__steps">
        <div className="employer-get-started__step">
          <span className="employer-get-started__number">1</span>
          <div>
            <h2>Создайте аккаунт</h2>
            <p>
              Зарегистрируйтесь на платформе, чтобы получить доступ к возможностям работодателя.
            </p>
          </div>
        </div>
        <div className="employer-get-started__step">
          <span className="employer-get-started__number">2</span>
          <div>
            <h2>Создайте компанию</h2>
            <p>
              Добавьте информацию о своей компании. Она будет отображаться на страницах
              вакансий.
            </p>
          </div>
        </div>
        <div className="employer-get-started__step">
          <span className="employer-get-started__number">3</span>
          <div>
            <h2>Публикуйте вакансии</h2>
            <p>
              После создания компании вы сможете размещать вакансии и получать отклики от
              кандидатов.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EmployerGetStarted