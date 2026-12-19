import { createSlice } from '@reduxjs/toolkit';
const load = () => { try { return JSON.parse(localStorage.getItem('gardenia-cart') || '[]'); } catch { return []; } };
const initialState = { items: load() };
const persist = (items) => { try { localStorage.setItem('gardenia-cart', JSON.stringify(items)); } catch {} };
const cartSlice = createSlice({ name:'cart', initialState, reducers:{
 addToCart(state, action){ const p=action.payload; const found=state.items.find(i=>String(i.id)===String(p.id)); if(found) found.quantity+=1; else state.items.push({...p, quantity:1}); persist(state.items); },
 removeFromCart(state, action){ state.items=state.items.filter(i=>String(i.id)!==String(action.payload)); persist(state.items); },
 changeQuantity(state, action){ const {id, quantity}=action.payload; const item=state.items.find(i=>String(i.id)===String(id)); if(item){item.quantity=Math.max(1,Number(quantity)||1);} persist(state.items); },
 clearCart(state){state.items=[];persist(state.items);}
}});
export const {addToCart,removeFromCart,changeQuantity,clearCart}=cartSlice.actions;
export const selectCartItems=s=>s.cart.items; export const selectCartCount=s=>s.cart.items.reduce((n,i)=>n+i.quantity,0); export const selectCartTotal=s=>s.cart.items.reduce((n,i)=>n+(Number(i.price)||0)*i.quantity,0);
export default cartSlice.reducer;