import{j as r}from"./iframe-C26-25S-.js";import{u as i,aC as s,aD as l}from"./store-EnALP4n4.js";import{T as a}from"./tooltip-core-QwIJyKSO.js";import{u as o}from"./useTranslation-BzgaWrW_.js";import{F as u}from"./file-text-BXMJou40.js";function m({componentIngredient:e}){const{t}=o("ingredients"),n=i();return!e||e.type!=="ingredient"?null:r.jsx(a,{content:t("tooltips.viewDetails"),children:r.jsx(u,{className:"pf-ingredient-modal-icon",onClick:()=>{n(s(e?.id?.toString()??null)),n(l())}})})}m.__docgenInfo={description:"",methods:[],displayName:"IngredientModalTrigger",props:{componentIngredient:{required:!1,tsType:{name:"union",raw:`{
  id?: string | number | null;
  type?: string | null;
} | null`,elements:[{name:"signature",type:"object",raw:`{
  id?: string | number | null;
  type?: string | null;
}`,signature:{properties:[{key:"id",value:{name:"union",raw:"string | number | null",elements:[{name:"string"},{name:"number"},{name:"null"}],required:!1}},{key:"type",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}}]}},{name:"null"}]},description:""}}};export{m as I};
