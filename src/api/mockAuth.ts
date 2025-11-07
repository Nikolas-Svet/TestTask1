import type {IApiUserData, IUser} from '@/types/user.ts'

async function fetchUsers(): Promise<IApiUserData[]> {
    const res = await fetch('/mock/users.json', {cache: 'no-store'})
    if (!res.ok) throw new Error('Не удалось загрузить users.json')
    const data = await res.json()
    return data.users as IApiUserData[]
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export async function authLogin(login: string, password: string): Promise<IUser> {
    if (!login.trim()) throw new Error('Введите логин')
    if (password.length < 8) throw new Error('Пароль должен быть не короче 8 символов')

    await sleep(300)
    const users = await fetchUsers()
    const user = users.find((u) => u.login === login && u.password === password)
    if (!user) throw new Error('Неверный логин или пароль')
    return user
}
