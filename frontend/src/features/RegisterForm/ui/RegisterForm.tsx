import './styles.scss';

const RegisterForm = () => {
  return (
    <form action="" className="register-form">
      <div className="register-form__email">
        <label htmlFor="register-form__email-input">Введите почту:</label>
        <input id="register-form__email-input" type="email" />
      </div>
      <div className="register-form__name">
        <label htmlFor="register-form__name-input">Введите имя:</label>
        <input id="register-form__name-input" type="text" />
      </div>
      <div className="register-form__password">
        <label htmlFor="register-form__password-input">Введите пароль:</label>
        <input id="register-form__password-input" type="text" />
      </div>
      <div className="register-form__check-password">
        <label htmlFor="register-form__password-input">Повторите пароль:</label>
        <input id="register-form__check-password-input" type="text" />
      </div>
      <button className="primary-button register-form__button">зарегестрироваться</button>
    </form>
  );
};

export default RegisterForm;
