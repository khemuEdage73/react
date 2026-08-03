import { createStore, combineReducers } from 'redux';
 const initialState = {
    fullName : "",
    mobile: null,
    balance: 0
 }

 const transInitialState = {
    transaction:[],
    nextId : 1
 }


 function accReducer(state = initialState, action){
    switch(action.type){
        case 'DEPOSITE':
            return {
                ...state, balance: state.balance + action.payload
            }
        case 'SET_PROFILE':
            return {
                ...state, fullName: action.payload.fullName, mobile: action.payload.mobile
            }
        case 'WITHDRAW':
            return {
                ...state, balance: state.balance - action.payload
            }
        case 'RESET':
            return initialState;
        default: 
                return state
    }
 }

 function transactionReducer(state = transInitialState, action){
      switch(action.type){
        case "ADD":
            return{
                ...state, nextId : state.nextId +1, 
                transaction:[
                    ...state.transaction,
                    {
                        id: state.nextId,
                        amt: action.payload.amt,
                        type:action.payload.type,
                        date: action.payload.date
                    }
                ]
            }
            default:
                return state
      }
 }

const rootReducer = combineReducers({
    account: accReducer,
    transactions: transactionReducer
}
)

const store = createStore(rootReducer,
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

// console.log(store.getState());
// store.dispatch({type: 'DEPOSITE', payload: 500})
// console.log('State: ',store.getState());
// store.dispatch({type:'SET_PROFILE', payload:{fullName:"Sam", mobile:987654321}});
// console.log('State: ',store.getState());
// store.dispatch({type: 'WITHDRAW', payload: 100})
// console.log('State: ',store.getState());
// store.dispatch({type: 'RESET'})
// console.log('State: ',store.getState());

export default store;

