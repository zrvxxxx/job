import './styles.scss'

const LoginForm = () => {
    return (
        <form action="" className="login-form">
            <div className="login-form__identifier">
                <label htmlFor="login-form__identifier">Эл. почта или имя пользователя:</label>
                <input id="login-form__identifier" type="text" aria-label="Ввод идентификатора" />
            </div>
            <div className="login-form__password">
                <label htmlFor="login-form__password">Пароль:</label>
                <input
                    id="login-form__password"
                    type="text"
                    aria-label="Ввод пароля"
                />
            </div>
            <div>
                <button className="primary-button login-form__button">
                    вход
                </button>
            </div>
        </form>
    )
}

export default LoginForm