import request from "../utils/request";

// 获取用户管理数据（管理员登录）
export function getUserManageData(pn, size, keyword) {
  return request({
    url: `/admin/pageUser/${pn}/${size}`,
    method: "get",
    params: { keyword },
  });
}

// 冻结用户
export function freezeUser(id) {
  return request({
    url: "/admin/freezeUser",
    method: "post",
    params: { id },
  });
}

// 解冻用户
export function unfreezeUser(id) {
  return request({
    url: "/admin/unfreezeUser",
    method: "post",
    params: { id },
  });
}

// 获取歌手管理数据（管理员登录）
export function getMusicManageData(pn, size, keyword) {
  return request({
    url: `/admin/pageMusic/${pn}/${size}`,
    method: "get",
    params: { keyword },
  });
}

// 冻结歌曲
export function freezeMusic(id) {
  return request({
    url: "/admin/freezeMusic",
    method: "post",
    params: { id },
  });
}

// 解冻歌曲
export function unfreezeMusic(id) {
  return request({
    url: "/admin/unfreezeMusic",
    method: "post",
    params: { id },
  });
}

// 获取歌手管理数据（歌手登录）
export function getSingerMusicManageData(pn, size, keyword) {
  return request({
    url: `/singer/pageMusic/${pn}/${size}`,
    method: "get",
    params: { keyword },
  });
}
// 删除歌曲
export function deleteMusic(musicId) {
  return request({
    url: "/singer/delete",
    method: "post",
    params: { musicId },
  });
}

// 修改歌曲信息
export function editMusic({
  musicId,
  musicName,
  musicUrl,
  activation,
  imageUrl,
  lyric,
  timelength,
  tagList,
}) {
  return request({
    url: "/singer/update",
    method: "post",
    data: {
      musicId,
      musicName,
      musicUrl,
      activation,
      imageUrl,
      lyric,
      timelength,
      tagList,
    },
  });
}
// 添加歌曲
export function addMusic({
  musicName,
  musicUrl,
  activation,
  imageUrl,
  lyric,
  timelength,
  tagList,
}) {
  return request({
    url: "/singer/addMusic",
    method: "post",
    data: {
      musicName,
      musicUrl,
      activation,
      imageUrl,
      lyric,
      timelength,
      tagList,
    },
  });
}