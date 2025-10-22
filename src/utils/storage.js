const INFO_KEY = 'userInfo'

// 获取用户信息
export const getInfo = () => {
  const result = localStorage.getItem(INFO_KEY)

  return result ? JSON.parse(result) : { token: '', userId: '' }
}

// 保存用户信息
export const setInfo = (info) => {
  localStorage.setItem(INFO_KEY, JSON.stringify(info))
}

// 删除用户信息
export const removeInfo = () => {
  localStorage.removeItem(INFO_KEY)
}
