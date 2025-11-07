export interface IUser {
  id: number
  login: string
  name: string
  email: string
  role: string
}

export interface IApiUserData extends IUser {
  password: string
}
