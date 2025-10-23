import request from '@/utils/request'

// 获取商品列表
export const getProListAPI = (paramsObj) => {
  const { categoryId, goodsName, page } = paramsObj
  return request('/goods/list', {
    params: {
      categoryId,
      goodsName,
      page
    }
  })
}
