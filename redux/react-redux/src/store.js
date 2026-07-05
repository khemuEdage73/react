import {createStore} from 'redux'

const initialState = {
      fullName:"",
      mobil: null,
      balance: 0
}

function accReducer(state = initialState, action){
    switch(action.type){
        case 'DEPOSIT' :
            return {
                ...state, balance: state.balance + action.payload
            };
        case 'SET_PROFILE':
            return{
                ...state, fullName: action.payload.fullName, mobile: action.payload.mobile
            }

        case 'WITHDRAW':
            return{
                ...state, balance: state.balance - action.payload
            }
        case 'RESET':
            return initialState
            
        default:
            return state

    }
}

const store = createStore(accReducer,
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__() //enable redux devtools
);

// console.log('state :', store.getState());
// store.dispatch({
//     type: 'DEPOSITE',
//     payload: 500
// })
// store.dispatch({type:'SET_PROFILE',
//     payload:{
//         fullName:'Khemu',
//         mobile:78996945
//     }
// })
// store.dispatch({
//     type:'WITHDRAW',
//     payload: 100
// })
// store.dispatch({
//     type:'RESET'
// })

// console.log('state :', store.getState());

export default store