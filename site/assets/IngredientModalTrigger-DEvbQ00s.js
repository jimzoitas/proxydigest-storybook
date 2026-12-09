import{j as r}from"./iframe-CwKsx64y.js";import{u as i,aC as s,aD as l}from"./store-DUGH79gD.js";import{T as a}from"./tooltip-core-BDwOAMjd.js";import{u as o}from"./useTranslation-C0HfLu0C.js";import{F as u}from"./file-text-D_CRgaLc.js";function m({componentIngredient:e}){const{t}=o("ingredients"),n=i();return!e||e.type!=="ingredient"?null:r.jsx(a,{content:t("tooltips.viewDetails"),children:r.jsx(u,{className:"pf-ingredient-modal-icon",onClick:()=>{n(s(e?.id?.toString()??null)),n(l())}})})}m.__docgenInfo={description:"",methods:[],displayName:"IngredientModalTrigger",props:{componentIngredient:{required:!1,tsType:{name:"union",raw:`{
  id?: string | number | null;
  type?: string | null;
} | null`,elements:[{name:"signature",type:"object",raw:`{
  id?: string | number | null;
  type?: string | null;
}`,signature:{properties:[{key:"id",value:{name:"union",raw:"string | number | null",elements:[{name:"string"},{name:"number"},{name:"null"}],required:!1}},{key:"type",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}}]}},{name:"null"}]},description:""}}};export{m as I};
