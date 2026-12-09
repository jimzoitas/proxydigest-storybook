import{j as r}from"./iframe-CfKBnCUd.js";import{u as i,ax as s,ay as l}from"./store-QuMBGNdU.js";import{T as a}from"./tooltip-core-wwdouA91.js";import{u as o}from"./useTranslation-OgPsB4CM.js";import{F as u}from"./file-text-k6Con0Sg.js";function m({componentIngredient:e}){const{t}=o("ingredients"),n=i();return!e||e.type!=="ingredient"?null:r.jsx(a,{content:t("tooltips.viewDetails"),children:r.jsx(u,{className:"pf-ingredient-modal-icon",onClick:()=>{n(s(e?.id?.toString()??null)),n(l())}})})}m.__docgenInfo={description:"",methods:[],displayName:"IngredientModalTrigger",props:{componentIngredient:{required:!1,tsType:{name:"union",raw:`{
  id?: string | number | null;
  type?: string | null;
} | null`,elements:[{name:"signature",type:"object",raw:`{
  id?: string | number | null;
  type?: string | null;
}`,signature:{properties:[{key:"id",value:{name:"union",raw:"string | number | null",elements:[{name:"string"},{name:"number"},{name:"null"}],required:!1}},{key:"type",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}}]}},{name:"null"}]},description:""}}};export{m as I};
