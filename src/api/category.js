import request from '@/utils/request'

// 获取分类数据
export const getCategoryDateAPI = () => {
  return request('/category/list')
}
