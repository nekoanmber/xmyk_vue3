import request from '@/utils/request'

// 查询牙科计划列表
export function listPlan(query) {
  return request({
    url: '/dentistservice/plan/list',
    method: 'get',
    params: query
  })
}

// 查询牙科计划详细
export function getPlan(id) {
  return request({
    url: '/dentistservice/plan/' + id,
    method: 'get'
  })
}

// 新增牙科计划
export function addPlan(data) {
  return request({
    url: '/dentistservice/plan',
    method: 'post',
    data: data
  })
}

// 修改牙科计划
export function updatePlan(data) {
  return request({
    url: '/dentistservice/plan',
    method: 'put',
    data: data
  })
}

// 删除牙科计划
export function delPlan(id) {
  return request({
    url: '/dentistservice/plan/' + id,
    method: 'delete'
  })
}

//查询所有牙科套餐
export function getAllPlans() { 
  return request({
    url: '/dentistservice/plan/getAllPlans',
    method: 'get'
  })
}