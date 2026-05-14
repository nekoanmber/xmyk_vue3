import request from '@/utils/request'

// 查询牙科等级列表
export function listLevel(query) {
  return request({
    url: '/dentistservice/level/list',
    method: 'get',
    params: query
  })
}

// 查询牙科等级详细
export function getLevel(id) {
  return request({
    url: '/dentistservice/level/' + id,
    method: 'get'
  })
}

// 新增牙科等级
export function addLevel(data) {
  return request({
    url: '/dentistservice/level',
    method: 'post',
    data: data
  })
}

// 修改牙科等级
export function updateLevel(data) {
  return request({
    url: '/dentistservice/level',
    method: 'put',
    data: data
  })
}

// 删除牙科等级
export function delLevel(id) {
  return request({
    url: '/dentistservice/level/' + id,
    method: 'delete'
  })
}
