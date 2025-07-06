// store/modules/user.js

const state = {
  role: "admin", 
};

const mutations = {
  SET_ROLE(state, role) {
    state.role = role;
  },
};

const actions = {
  setRole({ commit }, role) {
    commit("SET_ROLE", role);
  },
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
