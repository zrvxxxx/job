import LoginForm from "@/features/login";
import { useEffect } from "react"

import './styles.scss'

const LoginPage = () => {
    useEffect(() => {
        document.documentElement.classList.add('no-scroll');

        return () => {
            document.documentElement.classList.remove('no-scroll');
        };
    }, []);

    return (
        <main className="login-page__main">
            <LoginForm />
        </main>
    )
}

export default LoginPage