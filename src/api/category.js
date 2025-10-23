import request from '@/utils/request'

// 获取分类数据
export const getCategoryData = () => {
  return request('/category/list')
}

// 获取商品评价
export const getProComments = (goodsId, limit) => {
  return request('/comment/listRows', {
    params: {
      goodsId,
      limit
    }
  })
}
