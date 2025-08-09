import {CHANGE_LOGIN, CHANGE_SCORE} from "../actions/userAction.ts";
import type {ActionInterface, StateInterface} from "../utils/types.ts";
import {initialState} from "../configureStore/store.ts";

// const initialState = {
//     user: {
//         userName: "",
//         password: "",
//     },
//     scores: {
//         score: 0,
//     }
// }

export const userReducer = (state: StateInterface = initialState, action: ActionInterface) => {
    switch (action.type) {
        case CHANGE_LOGIN:
            return {...state, user: {...state.user, login: action.payload}};
        case CHANGE_SCORE:
            if (typeof action.payload !== "number") {
                return state;
            }
            if (action.payload < 0 && state.scores.score + action.payload >= 0) {
                return {...state, scores: {...state.scores, score: state.scores.score - action.payload}};
            }
            if (action.payload >= 0) {
                return {...state, scores: {...state.scores, score: state.scores.score + action.payload}};
            }
            return state;
        default:
            return state;
    }
}