import{j as e}from"./iframe-BJPhTSVj.js";import{u as l,o,p as a}from"./store-0vYznFfi.js";import{u}from"./useTranslation-Ckr9LGnr.js";import{T as m,a as p,b as d}from"./tooltip-CubI6Q_3.js";import{B as g}from"./button-OjsZkeGB.js";import{F as c}from"./file-text-C0BSPh46.js";function f({componentIngredient:n}){const{t:r}=u("ingredients"),t=l();if(n?.type!=="ingredient")return null;const i=r("tooltips.viewDetails");return e.jsxs(m,{children:[e.jsx(p,{render:e.jsx(g,{type:"button",emphasis:"ghost",size:"xxsmall",iconOnly:!0,iconSize:"small",iconTone:"muted","aria-label":i,onClick:s=>{s.stopPropagation(),t(o(n.id?.toString()??null)),t(a())},children:e.jsx(c,{"aria-hidden":"true"})})}),e.jsx(d,{children:i})]})}f.__docgenInfo={description:"",methods:[],displayName:"IngredientModalTrigger",props:{componentIngredient:{required:!1,tsType:{name:"union",raw:`{
  id?: string | number | null;
  type?: string | null;
} | null`,elements:[{name:"signature",type:"object",raw:`{
  id?: string | number | null;
  type?: string | null;
}`,signature:{properties:[{key:"id",value:{name:"union",raw:"string | number | null",elements:[{name:"string"},{name:"number"},{name:"null"}],required:!1}},{key:"type",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}}]}},{name:"null"}]},description:""}}};export{f as I};
