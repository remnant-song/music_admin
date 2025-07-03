import request from "../utils/request";

// 获取未读消息条数
export function getUnReadMsgNum() {
  return request({
    url: "/msg/getCount",
    method: "get",
  });
}

// 将所有消息变为已读
export function modifyAllRead() {
  return request({
    url: "/msg/readMsg",
    method: "post",
  });
}

// 发布消息
export function publicInfo(title, message, togroup, towhose) {
  return request({
    url: "/msg/addMsg",
    method: "post",
    params: { title, message, togroup, towhose },
  });
}

// 获取所有消息
export function getAllMessage() {
  return request({
    url: "/msg/getMsg",
    method: "get",
  });
}