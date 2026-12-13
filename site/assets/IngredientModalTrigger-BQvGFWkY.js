import{j as r}from"./iframe-BQpxr49o.js";import{u as i,aC as s,aD as l}from"./store-BHgyjeRD.js";import{T as a}from"./tooltip-core-C9ltr4Pf.js";import{u as o}from"./useTranslation-2aI_4D4F.js";import{F as u}from"./file-text-BF9jC8Ik.js";function m({componentIngredient:e}){const{t}=o("ingredients"),n=i();return!e||e.type!=="ingredient"?null:r.jsx(a,{content:t("tooltips.viewDetails"),children:r.jsx(u,{className:"pf-ingredient-modal-icon",onClick:()=>{n(s(e?.id?.toString()??null)),n(l())}})})}m.__docgenInfo={description:"",methods:[],displayName:"IngredientModalTrigger",props:{componentIngredient:{required:!1,tsType:{name:"union",raw:`{
  id?: string | number | null;
  type?: string | null;
} | null`,elements:[{name:"signature",type:"object",raw:`{
  id?: string | number | null;
  type?: string | null;
}`,signature:{properties:[{key:"id",value:{name:"union",raw:"string | number | null",elements:[{name:"string"},{name:"number"},{name:"null"}],required:!1}},{key:"type",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}}]}},{name:"null"}]},description:""}}};export{m as I};
