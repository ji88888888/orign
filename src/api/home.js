import request from '@/utils/request'

// 获取首页信息
export const getHomeDataAPI = () => {
  return request('/page/detail', {
    params: {
      pageId: 0
    }
  })
}
