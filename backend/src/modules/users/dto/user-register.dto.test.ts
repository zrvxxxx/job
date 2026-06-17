import { describe, expect, it } from "vitest"

import { UserRegisterDto } from "./user-register.dto"

describe('UserRegisterDto', () => {
    it('Проверка что dto создаётся корректно', () => {
        const registerDataDto = UserRegisterDto.create({
            name: 'oleg',
            email: 'asdfasdf@gmail.com',
            password: 'aasfd1414aA!',
        })

        expect(registerDataDto).toBeInstanceOf(UserRegisterDto)
    })

    it('Проверка что все поля в dto заполняются корректно', () => {
        const registerDataDto = UserRegisterDto.create({
            name: 'oleg',
            email: 'asdfasdf@gmail.com',
            password: 'aasfd1414aA!',
        })

        expect(registerDataDto.name).toBe('oleg')
        expect(registerDataDto.email).toBe('asdfasdf@gmail.com')
        expect(registerDataDto.password).toBe('aasfd1414aA!')
    })

    it('Проверка что при попытке ввода слишком короткого имени dto выдаёт ошибку', () => {
        const createUserRegisterDto = () => {
            UserRegisterDto.create({
                name: '',
                email: 'asdfasdf@gmail.com',
                password: 'aasfd1414aA!',
            })
        }

        expect(createUserRegisterDto).toThrow()
    })

    it('Проверка что при попытке ввода слишком длинного имени dto выдаёт ошибку', () => {
        let nameString = ''

        for (let i = 0; i <= 70; i++) {
            nameString += 'a'
        }

        const createUserRegisterDto = () => {
            UserRegisterDto.create({
                name: nameString,
                email: 'asdfasdf@gmail.com',
                password: 'aasfd1414aA!',
            })
        }

        expect(createUserRegisterDto).toThrow()
    })

    it('Проверка что при отсутствии @ в поле почты dto вернёт ошибку', () => {
        const createUserRegisterDto = () => {
            UserRegisterDto.create({
                name: 'oleg',
                email: 'asdfasdfgmail.com',
                password: 'aasfd1414aA!',
            })
        }

        expect(createUserRegisterDto).toThrow()
    })

    it('Проверка что при отсутствии . в поле почты dto вернёт ошибку', () => {
        const createUserRegisterDto = () => {
            UserRegisterDto.create({
                name: 'oleg',
                email: 'asdfasdf@gmailcom',
                password: 'aasfd1414aA!',
            })
        }

        expect(createUserRegisterDto).toThrow()
    })

    it('Проверка что при слишком короткой почте dto вернёт ошибку', () => {
        const createUserRegisterDto = () => {
            UserRegisterDto.create({
                name: 'oleg',
                email: '@.',
                password: 'aasfd1414aA!',
            })
        }

        expect(createUserRegisterDto).toThrow()
    })

    it('Проверка что при слишком длинной почте dto вернёт ошибку', () => {
        let emailString = ''

        for (let i = 0; i <= 250; i++) {
            emailString += 'a'
        }

        const createUserRegisterDto = () => {
            UserRegisterDto.create({
                name: 'oleg',
                email: `${emailString}@gmail.com`,
                password: 'aasfd1414aA!',
            })
        }

        expect(createUserRegisterDto).toThrow()
    })

    it('Проверка что при отсутствии спец символа в строке пароля dto вернёт ошибку', () => {
        const createUserRegisterDto = () => {
            UserRegisterDto.create({
                name: 'oleg',
                email: 'asdfasdf@gmail.com',
                password: 'aasfd1414aA',
            })
        }

        expect(createUserRegisterDto).toThrow()
    })


    it('Проверка что при отсутствии заглавной буквы в строке пароля dto вернёт ошибку', () => {
        const createUserRegisterDto = () => {
            UserRegisterDto.create({
                name: 'oleg',
                email: 'asdfasdf@gmail.com',
                password: 'aasfd1414a!',
            })
        }

        expect(createUserRegisterDto).toThrow()
    })

    it('Проверка что при отсутствии строчной буквы в строке пароля dto вернёт ошибку', () => {
        const createUserRegisterDto = () => {
            UserRegisterDto.create({
                name: 'oleg',
                email: 'asdfasdf@gmail.com',
                password: 'AAAAAA1414A!',
            })
        }

        expect(createUserRegisterDto).toThrow()
    })


    it('Проверка что при отсутствии цифры в строке пароля dto вернёт ошибку', () => {
        const createUserRegisterDto = () => {
            UserRegisterDto.create({
                name: 'oleg',
                email: 'asdfasdf@gmail.com',
                password: 'AAAAAAaasdfA!',
            })
        }

        expect(createUserRegisterDto).toThrow()
    })
})