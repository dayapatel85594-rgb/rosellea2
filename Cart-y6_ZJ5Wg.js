var C=Object.defineProperty,q=Object.defineProperties;var F=Object.getOwnPropertyDescriptors;var p=Object.getOwnPropertySymbols;var R=Object.prototype.hasOwnProperty,z=Object.prototype.propertyIsEnumerable;var b=(r,t,c)=>t in r?C(r,t,{enumerable:!0,configurable:!0,writable:!0,value:c}):r[t]=c,v=(r,t)=>{for(var c in t||(t={}))R.call(t,c)&&b(r,c,t[c]);if(p)for(var c of p(t))z.call(t,c)&&b(r,c,t[c]);return r},y=(r,t)=>q(r,F(t));import{a as L,b as W,j as e}from"./index-yVSB6QgD.js";import{N as j,F as f}from"./Footer-BHBKzrRK.js";import{r as I,L as N}from"./router-BCxCkPbr.js";import"./vendor-DomL0yj5.js";function $(){const{items:r,loading:t,updateCartItem:c,removeFromCart:k,getCartTotal:s}=L(),{user:_}=W(),[l,w]=I.useState({}),d=(a,n)=>{n<1||(w(i=>y(v({},i),{[a]:n})),c(a,n))},S=a=>{k(a)};return t?e.jsxs(e.Fragment,{children:[e.jsx(j,{}),e.jsx("div",{className:"container",style:{paddingTop:"120px",minHeight:"60vh"},children:e.jsx("div",{className:"text-center",children:e.jsx("div",{className:"spinner-border text-primary",role:"status",children:e.jsx("span",{className:"visually-hidden",children:"Loading..."})})})}),e.jsx(f,{})]}):e.jsxs(e.Fragment,{children:[e.jsx(j,{}),e.jsxs("div",{className:"container",style:{paddingTop:"120px",paddingBottom:"80px"},children:[e.jsx("h2",{className:"text-center mb-5",style:{color:"var(--accent-gold)",fontFamily:"Playfair Display, serif",letterSpacing:"2px",textShadow:"0 2px 8px rgba(212,175,55,0.08)"},children:"Shopping Cart"}),r.length===0?e.jsxs("div",{className:"text-center py-5",children:[e.jsx("h4",{style:{color:"var(--text-primary)"},children:"Your cart is empty"}),e.jsx("p",{className:"text-muted",children:"Add some beautiful pieces to your collection"}),e.jsx(N,{to:"/",className:"btn btn-luxury",children:"Continue Shopping"})]}):e.jsxs("div",{className:"row",children:[e.jsx("div",{className:"col-lg-8",children:r.map(a=>{var n,i,m,x,h,u,g;return e.jsx("div",{className:"card mb-3 cart-card-premium",style:{borderRadius:"20px",boxShadow:"var(--shadow-luxury)"},children:e.jsx("div",{className:"card-body",children:e.jsxs("div",{className:"row align-items-center",children:[e.jsx("div",{className:"col-md-3",children:e.jsx("img",{src:((i=(n=a.product)==null?void 0:n.images)==null?void 0:i[0])||((m=a.product)==null?void 0:m.image),alt:(x=a.product)==null?void 0:x.title,className:"img-fluid rounded",style:{height:"120px",objectFit:"cover",borderRadius:"16px"}})}),e.jsxs("div",{className:"col-md-6",children:[e.jsx("h5",{style:{color:"var(--text-primary)",fontWeight:700},children:(h=a.product)==null?void 0:h.title}),e.jsxs("p",{className:"mb-1",style:{color:"var(--accent-mauve)",fontWeight:500},children:[a.size&&`Size: ${a.size}`,a.size&&a.color&&" | ",a.color&&`Color: ${a.color}`]}),e.jsxs("p",{className:"fw-bold",style:{color:"var(--accent-gold)",fontSize:"1.2rem"},children:["₹",(u=a.price)==null?void 0:u.toLocaleString("en-IN",{style:"decimal",maximumFractionDigits:2})]})]}),e.jsxs("div",{className:"col-md-3",children:[e.jsxs("div",{className:"d-flex align-items-center mb-2 cart-qty-group",children:[e.jsx("button",{className:"btn btn-sm btn-outline-secondary cart-qty-btn",style:{borderRadius:"50%",width:"36px",height:"36px",fontSize:"1.2rem",fontWeight:700,marginRight:"8px",transition:"background 0.2s, color 0.2s"},onClick:()=>{var o;return d(a._id,((o=l[a._id])!=null?o:a.quantity)-1)},tabIndex:0,children:"-"}),e.jsx("span",{className:"mx-2",style:{minWidth:"32px",display:"inline-block",textAlign:"center",color:"var(--text-primary)",fontWeight:600,fontSize:"1.1rem"},children:(g=l[a._id])!=null?g:a.quantity}),e.jsx("button",{className:"btn btn-sm btn-outline-secondary cart-qty-btn",style:{borderRadius:"50%",width:"36px",height:"36px",fontSize:"1.2rem",fontWeight:700,marginLeft:"8px",transition:"background 0.2s, color 0.2s"},onClick:()=>{var o;return d(a._id,((o=l[a._id])!=null?o:a.quantity)+1)},tabIndex:0,children:"+"})]}),e.jsx("button",{className:"btn btn-sm btn-outline-danger w-100 cart-remove-btn",style:{borderRadius:"12px",fontWeight:600,letterSpacing:"1px",transition:"background 0.2s, color 0.2s"},onClick:()=>S(a._id),children:"Remove"})]})]})})},a._id)})}),e.jsx("div",{className:"col-lg-4",children:e.jsx("div",{className:"card cart-summary-premium",style:{borderRadius:"20px",boxShadow:"var(--shadow-luxury)"},children:e.jsxs("div",{className:"card-body",children:[e.jsx("h5",{className:"card-title",style:{color:"var(--accent-gold)",fontWeight:700},children:"Order Summary"}),e.jsx("hr",{}),e.jsxs("div",{className:"d-flex justify-content-between mb-2",children:[e.jsx("span",{children:"Subtotal:"}),e.jsxs("span",{children:["₹",s().toLocaleString("en-IN",{style:"decimal",maximumFractionDigits:2})]})]}),e.jsxs("div",{className:"d-flex justify-content-between mb-2",children:[e.jsx("span",{children:"Shipping:"}),e.jsx("span",{children:s()>1e4?"Free":"₹500.00"})]}),e.jsxs("div",{className:"d-flex justify-content-between mb-2",children:[e.jsx("span",{children:"Tax:"}),e.jsxs("span",{children:["₹",(s()*.08).toLocaleString("en-IN",{style:"decimal",maximumFractionDigits:2})]})]}),e.jsx("hr",{}),e.jsxs("div",{className:"d-flex justify-content-between fw-bold",children:[e.jsx("span",{children:"Total:"}),e.jsxs("span",{children:["₹",(s()+(s()>1e4?0:500)+s()*.08).toLocaleString("en-IN",{style:"decimal",maximumFractionDigits:2})]})]}),e.jsx(N,{to:"/checkout",className:"btn btn-luxury w-100 mt-3",style:{fontWeight:700,fontSize:"1.1rem",letterSpacing:"1px"},children:"Proceed to Checkout"})]})})})]})]}),e.jsx(f,{}),e.jsx("style",{children:`
        .cart-card-premium {
          background: linear-gradient(135deg, var(--white) 80%, var(--accent-sage) 100%);
          border: 1.5px solid var(--accent-gold);
        }
        .cart-summary-premium {
          background: linear-gradient(135deg, var(--accent-gold) 5%, var(--white) 95%);
          border: 1.5px solid var(--accent-gold);
        }
        .cart-qty-btn:hover, .cart-qty-btn:focus {
          background: var(--accent-gold);
          color: var(--white);
          outline: none;
        }
        .cart-qty-btn:active {
          background: var(--accent-rose);
          color: var(--white);
        }
        .cart-remove-btn:hover, .cart-remove-btn:focus {
          background: var(--accent-rose);
          color: var(--white);
          outline: none;
        }
        .cart-remove-btn:active {
          background: var(--accent-mauve);
          color: var(--white);
        }
        [data-theme="dark"] .cart-card-premium {
          background: linear-gradient(135deg, #23201c 80%, var(--accent-sage) 100%);
          border: 1.5px solid var(--accent-gold);
        }
        [data-theme="dark"] .cart-summary-premium {
          background: linear-gradient(135deg, var(--accent-gold) 5%, #23201c 95%);
          border: 1.5px solid var(--accent-gold);
        }
        [data-theme="dark"] .cart-qty-btn:hover, [data-theme="dark"] .cart-qty-btn:focus {
          background: var(--accent-gold);
          color: var(--text-primary);
        }
        [data-theme="dark"] .cart-qty-btn:active {
          background: var(--accent-rose);
          color: var(--white);
        }
        [data-theme="dark"] .cart-remove-btn:hover, [data-theme="dark"] .cart-remove-btn:focus {
          background: var(--accent-rose);
          color: var(--white);
        }
        [data-theme="dark"] .cart-remove-btn:active {
          background: var(--accent-mauve);
          color: var(--white);
        }
      `})]})}export{$ as default};
