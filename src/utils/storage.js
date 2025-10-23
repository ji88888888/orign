const INFO_KEY = 'userInfo'
const HISTORY_KEY = 'hitory_list'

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

// 获取历史记录
export const getHistoryList = () => {
  const res = localStorage.getItem(HISTORY_KEY)
  return res ? JSON.parse(res) : []
}

// 保存历史记录
export const setHistoryList = (list) => {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(list))
}
