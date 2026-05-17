import request from '@/utils/request'

// 查询服务项目列表
export function listProject(query) {
  return request({
    url: '/dentistservice/project/list',
    method: 'get',
    params: query
  })
}

// 查询服务项目详细
export function getProject(id) {
  return request({
    url: '/dentistservice/project/' + id,
    method: 'get'
  })
}

// 新增服务项目
export function addProject(data) {
  return request({
    url: '/dentistservice/project',
    method: 'post',
    data: data
  })
}

// 修改服务项目
export function updateProject(data) {
  return request({
    url: '/dentistservice/project',
    method: 'put',
    data: data
  })
}

// 删除服务项目
export function delProject(id) {
  return request({
    url: '/dentistservice/project/' + id,
    method: 'delete'
  })
}

//查询所有牙科项目
export function getAllProjects() { 
  return request({
    url: '/dentistservice/project/getAllProjects',
    method: 'get'
  })
}
