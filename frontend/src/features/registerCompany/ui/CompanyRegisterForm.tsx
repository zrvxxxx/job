import './styles.scss'

const CompanyRegisterForm = () => {
  return (
    <form action="" className="company-register-form">
      <div className="company-register-form__name">
        <label htmlFor="company-register-form__name">Название компании:</label>
        <input id="company-register-form__name" type="text" aria-label="Ввод имени" />
      </div>
      <div className="company-register-form__email">
        <label htmlFor="company-register-form__email">Почта:</label>
        <input
          id="company-register-form__email"
          type="email"
          aria-label="Ввод почты"
        />
      </div>
      <div className="company-register-form__password">
        <label htmlFor="company-register-form__password">Пароль:</label>
        <input
          id="company-register-form__password"
          type="text"
          aria-label="Ввод пароля"
        />
      </div>
      <div className="company-register-form__confirm-password">
        <label htmlFor="company-register-form__confirm-password">Подтверждение пароля:</label>
        <input
          id="company-register-form__confirm-password"
          type="text"
          aria-label="Подтверждение пароля"
        />
      </div>
      <div>
        <button className="primary-button company-register-form__button">
          Зарегистрировать компанию
        </button>
      </div>
    </form>
  );
}

export default CompanyRegisterForm