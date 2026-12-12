import{j as n,r as y}from"./iframe-DdmS-fNz.js";import{f as w}from"./nutritionInfo.constants-D8rbvAEt.js";import{u as q}from"./useTranslation-CgFcuHSU.js";function h(e){try{const a=JSON.parse(e);if(Array.isArray(a))return a.join(", ")}catch{}return e}const j=e=>e.labelName?.trim()||e.ingredientName,o="var(--group-pattern-nutrition-labels-color-border-print-border)",u=w,A=e=>{const a=e.other.find(l=>l.name.toLowerCase()==="calories");return a?a.amount===null||a.amount===void 0?"—":a.declaredAmount??u(a.amount):e.energy_amount===null||e.energy_amount===void 0?"—":u(e.energy_amount)},p=()=>n.jsx("div",{className:"pf-analytics-template-fda__divider",children:n.jsx("div",{className:"pf-analytics-template-fda__hairline",style:{borderColor:o}})}),N=({formula:e,servingsPerContainer:a,className:l="",pdcaasChecked:s=!1,ingredientItems:t,recipeLayout:m=!1})=>{const{t:i}=q("analytics"),f=A(e),c=e.other.filter(r=>r.name.toLowerCase()!=="calories"),k=!!t&&t.length>0,g=(t??[]).filter(r=>!r.isTwoPercentOrLess),_=(t??[]).filter(r=>r.isTwoPercentOrLess);return n.jsxs("div",{className:"pf-analytics-template-fda__paper",children:[n.jsxs("div",{className:["pf-analytics-template-fda__root","pf-analytics-template-fda__leading",m?"pf-analytics-template-fda__root--recipe":"",l].join(" "),style:{border:`var(--group-pattern-nutrition-labels-print-thin) solid ${o}`},role:"figure","aria-label":i("nutritionLabel.nutritionFacts"),children:[n.jsx("div",{className:"pf-analytics-template-fda__title",children:i("nutritionLabel.nutritionFacts")}),(a||e.serving_size)&&n.jsxs("div",{className:"pf-analytics-template-fda__serving",children:[a&&n.jsxs("div",{className:"pf-analytics-template-fda__serving-label",children:[u(a)," ",i("nutritionLabel.servingsPerContainer")]}),n.jsxs("div",{className:"pf-analytics-template-fda__label-row",children:[n.jsx("div",{className:"pf-analytics-template-fda__serving-label",children:i("nutritionLabel.servingSize")}),n.jsxs("div",{className:"pf-analytics-template-fda__serving-value",children:[u(e.serving_size)," ",e.serving_size_unit??""]})]})]}),n.jsxs("div",{className:"pf-analytics-template-fda__calories",style:{borderBottom:`var(--group-pattern-nutrition-labels-print-emphasis) solid ${o}`},children:[n.jsx("div",{className:"pf-analytics-template-fda__amount-label",children:i("nutritionLabel.amountPerServing")}),n.jsxs("div",{className:"pf-analytics-template-fda__label-row",children:[n.jsx("div",{className:"pf-analytics-template-fda__calories-label",children:i("nutritionLabel.calories")}),n.jsx("div",{className:"pf-analytics-template-fda__calories-value",children:f})]})]}),n.jsx("div",{className:"pf-analytics-template-fda__daily-value-heading",style:{borderBottom:`var(--group-pattern-nutrition-labels-print-rule) solid ${o}`},children:i("nutritionLabel.percentDailyValue")}),n.jsx("div",{children:c.map((r,d)=>n.jsxs(y.Fragment,{children:[n.jsx(b,{nutrient:r,pdcaasChecked:s,recipeLayout:m}),d<c.length-1&&n.jsx(p,{})]},`${r.name}-${r.level}-${r.amount}-${d}`))}),!!e.vitamins_and_minerals?.length&&n.jsx("div",{className:"pf-analytics-template-fda__vitamins",children:e.vitamins_and_minerals.map((r,d)=>n.jsxs(y.Fragment,{children:[n.jsx(b,{nutrient:r,pdcaasChecked:s,recipeLayout:m}),d<(e.vitamins_and_minerals?.length??0)-1&&n.jsx(p,{})]},`vm-${r.name}-${r.level}-${r.amount}-${d}`))}),n.jsx("div",{className:"pf-analytics-template-fda__footnote",children:i("nutritionLabel.dailyValueFootnote")})]}),k&&n.jsxs("div",{className:"pf-analytics-template-fda__ingredients",children:[n.jsxs("span",{className:"pf-analytics-template-fda__emphasis",children:[i("ingredientList.heading")," "]}),n.jsx(v,{items:g}),_.length>0&&n.jsxs(n.Fragment,{children:[g.length>0&&", ",n.jsx("span",{"data-testid":"two-percent-or-less-phrase",children:i("ingredientList.twoPercentOrLess")})," ",n.jsx(v,{items:_})]}),"."]}),!!e.allergens?.length&&n.jsxs("div",{className:"pf-analytics-template-fda__allergens",children:[n.jsxs("span",{className:"pf-analytics-template-fda__emphasis",children:[i("nutritionLabel.contains")," "]}),e.allergens.join(", "),"."]})]})},v=({items:e})=>n.jsx(n.Fragment,{children:e.map((a,l)=>{const s=a.ingredientList?h(a.ingredientList):null;return n.jsxs("span",{children:[l>0&&", ",j(a),s&&` (${s})`]},a.ingredientId??`${a.ingredientName}-${l}`)})}),x=e=>{switch(!0){case e>=3:return"pf-analytics-template-fda__nutrient--level-deep";case e===2:return"pf-analytics-template-fda__nutrient--level-two";case e===1:return"pf-analytics-template-fda__nutrient--level-one";default:return"pf-analytics-template-fda__nutrient--level-root"}},C=e=>e?"pf-analytics-template-fda__emphasis":"pf-analytics-template-fda__nutrient--regular",b=({nutrient:e,pdcaasChecked:a=!1,recipeLayout:l=!1})=>{const s=e.name.toLowerCase().includes("protein"),t=e.amount!==null&&e.amount!==void 0,m=t&&e.daily_recommended_intake!==null&&e.daily_recommended_intake!==void 0&&(!s||a);return n.jsxs("div",{className:"pf-analytics-template-fda__nutrient",children:[n.jsxs("div",{className:[x(e.level),C(e.is_bold),"pf-analytics-template-fda__nutrient-label"].join(" "),children:[l&&e.name==="Added Sugars"?"Includes ":l&&e.name==="Trans Fat"?n.jsxs(n.Fragment,{children:[n.jsx("i",{children:"Trans"})," Fat"," "]}):e.name+" ",n.jsxs("span",{className:"pf-analytics-template-fda__nutrient-amount",children:[t?e.declaredAmount??u(e.amount):"—",t?e.unit:""]}),l&&e.name==="Added Sugars"&&" Added Sugars"]}),n.jsx("div",{className:"pf-analytics-template-fda__daily-value",children:m?`${u(e.daily_recommended_intake)}%`:""})]})};N.__docgenInfo={description:"",methods:[],displayName:"NutritionLabelFDATemplate",props:{formula:{required:!0,tsType:{name:"intersection",raw:`Omit<
  FormulaBlock,
  "energy_amount" | "other" | "vitamins_and_minerals"
> & {
  energy_amount: number | null;
  other: LabelNutrient[];
  vitamins_and_minerals?: LabelNutrient[];
}`,elements:[{name:"Omit",elements:[{name:"signature",type:"object",raw:`{
  name: string; // formula name (optional display)
  serving_size: number | string | null;
  serving_size_unit: string | null;
  energy_name: string; // e.g., "Total Energy" (we’ll prefer "Calories" row if present)
  energy_amount: number;
  energy_unit: string; // kcal
  other: Nutrient[];
  vitamins_and_minerals?: Nutrient[];
  allergens?: Allergens;
  pdcaas?: PDCAASData;
}`,signature:{properties:[{key:"name",value:{name:"string",required:!0}},{key:"serving_size",value:{name:"union",raw:"number | string | null",elements:[{name:"number"},{name:"string"},{name:"null"}],required:!0}},{key:"serving_size_unit",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}},{key:"energy_name",value:{name:"string",required:!0}},{key:"energy_amount",value:{name:"number",required:!0}},{key:"energy_unit",value:{name:"string",required:!0}},{key:"other",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  name: string;
  amount: number;
  unit: string | null;
  daily_recommended_intake: number | null; // %DV already (0-100); if null, hide
  is_bold: boolean;
  level: number; // 0, 1, 2... indenting level
}`,signature:{properties:[{key:"name",value:{name:"string",required:!0}},{key:"amount",value:{name:"number",required:!0}},{key:"unit",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}},{key:"daily_recommended_intake",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0}},{key:"is_bold",value:{name:"boolean",required:!0}},{key:"level",value:{name:"number",required:!0}}]}}],raw:"Nutrient[]",required:!0}},{key:"vitamins_and_minerals",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  name: string;
  amount: number;
  unit: string | null;
  daily_recommended_intake: number | null; // %DV already (0-100); if null, hide
  is_bold: boolean;
  level: number; // 0, 1, 2... indenting level
}`,signature:{properties:[{key:"name",value:{name:"string",required:!0}},{key:"amount",value:{name:"number",required:!0}},{key:"unit",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}},{key:"daily_recommended_intake",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0}},{key:"is_bold",value:{name:"boolean",required:!0}},{key:"level",value:{name:"number",required:!0}}]}}],raw:"Nutrient[]",required:!1}},{key:"allergens",value:{name:"Array",elements:[{name:"string"}],raw:"string[]",required:!1}},{key:"pdcaas",value:{name:"signature",type:"object",raw:`{
  score: number | null;
  amino_acid_score: number | null;
  digestibility: number | null;
  limiting_amino_acid: {
    name: string;
    nutrient_id: number;
    ratio: number;
  } | null;
  ingredient_warnings: PDCAASIngredientWarning[];
  formula_warnings: PDCAASFormulaWarning[];
  // API also returns camelCase
  ingredientWarnings?: PDCAASIngredientWarning[];
  formulaWarnings?: PDCAASFormulaWarning[];
}`,signature:{properties:[{key:"score",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0}},{key:"amino_acid_score",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0}},{key:"digestibility",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0}},{key:"limiting_amino_acid",value:{name:"union",raw:`{
  name: string;
  nutrient_id: number;
  ratio: number;
} | null`,elements:[{name:"signature",type:"object",raw:`{
  name: string;
  nutrient_id: number;
  ratio: number;
}`,signature:{properties:[{key:"name",value:{name:"string",required:!0}},{key:"nutrient_id",value:{name:"number",required:!0}},{key:"ratio",value:{name:"number",required:!0}}]}},{name:"null"}],required:!0}},{key:"ingredient_warnings",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  ingredient_id?: number;
  ingredient_name?: string;
  // API also returns camelCase
  ingredientId?: number;
  ingredientName?: string;
  status: "excluded" | "included";
  reason:
    | "insufficient_amino_acids"
    | "incomplete_amino_acids"
    | "missing_digestibility";
  missing_amino_acids?: string[] | null;
  missing_count?: number | null;
  // API also returns camelCase
  missingAminoAcids?: string[] | null;
  missingCount?: number | null;
}`,signature:{properties:[{key:"ingredient_id",value:{name:"number",required:!1}},{key:"ingredient_name",value:{name:"string",required:!1}},{key:"ingredientId",value:{name:"number",required:!1}},{key:"ingredientName",value:{name:"string",required:!1}},{key:"status",value:{name:"union",raw:'"excluded" | "included"',elements:[{name:"literal",value:'"excluded"'},{name:"literal",value:'"included"'}],required:!0}},{key:"reason",value:{name:"union",raw:`| "insufficient_amino_acids"
| "incomplete_amino_acids"
| "missing_digestibility"`,elements:[{name:"literal",value:'"insufficient_amino_acids"'},{name:"literal",value:'"incomplete_amino_acids"'},{name:"literal",value:'"missing_digestibility"'}],required:!0}},{key:"missing_amino_acids",value:{name:"union",raw:"string[] | null",elements:[{name:"Array",elements:[{name:"string"}],raw:"string[]"},{name:"null"}],required:!1}},{key:"missing_count",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"missingAminoAcids",value:{name:"union",raw:"string[] | null",elements:[{name:"Array",elements:[{name:"string"}],raw:"string[]"},{name:"null"}],required:!1}},{key:"missingCount",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}}]}}],raw:"PDCAASIngredientWarning[]",required:!0}},{key:"formula_warnings",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  reason: "all_ingredients_excluded" | "zero_protein";
  message: string;
}`,signature:{properties:[{key:"reason",value:{name:"union",raw:'"all_ingredients_excluded" | "zero_protein"',elements:[{name:"literal",value:'"all_ingredients_excluded"'},{name:"literal",value:'"zero_protein"'}],required:!0}},{key:"message",value:{name:"string",required:!0}}]}}],raw:"PDCAASFormulaWarning[]",required:!0}},{key:"ingredientWarnings",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  ingredient_id?: number;
  ingredient_name?: string;
  // API also returns camelCase
  ingredientId?: number;
  ingredientName?: string;
  status: "excluded" | "included";
  reason:
    | "insufficient_amino_acids"
    | "incomplete_amino_acids"
    | "missing_digestibility";
  missing_amino_acids?: string[] | null;
  missing_count?: number | null;
  // API also returns camelCase
  missingAminoAcids?: string[] | null;
  missingCount?: number | null;
}`,signature:{properties:[{key:"ingredient_id",value:{name:"number",required:!1}},{key:"ingredient_name",value:{name:"string",required:!1}},{key:"ingredientId",value:{name:"number",required:!1}},{key:"ingredientName",value:{name:"string",required:!1}},{key:"status",value:{name:"union",raw:'"excluded" | "included"',elements:[{name:"literal",value:'"excluded"'},{name:"literal",value:'"included"'}],required:!0}},{key:"reason",value:{name:"union",raw:`| "insufficient_amino_acids"
| "incomplete_amino_acids"
| "missing_digestibility"`,elements:[{name:"literal",value:'"insufficient_amino_acids"'},{name:"literal",value:'"incomplete_amino_acids"'},{name:"literal",value:'"missing_digestibility"'}],required:!0}},{key:"missing_amino_acids",value:{name:"union",raw:"string[] | null",elements:[{name:"Array",elements:[{name:"string"}],raw:"string[]"},{name:"null"}],required:!1}},{key:"missing_count",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"missingAminoAcids",value:{name:"union",raw:"string[] | null",elements:[{name:"Array",elements:[{name:"string"}],raw:"string[]"},{name:"null"}],required:!1}},{key:"missingCount",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}}]}}],raw:"PDCAASIngredientWarning[]",required:!1}},{key:"formulaWarnings",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  reason: "all_ingredients_excluded" | "zero_protein";
  message: string;
}`,signature:{properties:[{key:"reason",value:{name:"union",raw:'"all_ingredients_excluded" | "zero_protein"',elements:[{name:"literal",value:'"all_ingredients_excluded"'},{name:"literal",value:'"zero_protein"'}],required:!0}},{key:"message",value:{name:"string",required:!0}}]}}],raw:"PDCAASFormulaWarning[]",required:!1}}]},required:!1}}]}},{name:"union",raw:'"energy_amount" | "other" | "vitamins_and_minerals"',elements:[{name:"literal",value:'"energy_amount"'},{name:"literal",value:'"other"'},{name:"literal",value:'"vitamins_and_minerals"'}]}],raw:`Omit<
  FormulaBlock,
  "energy_amount" | "other" | "vitamins_and_minerals"
>`},{name:"signature",type:"object",raw:`{
  energy_amount: number | null;
  other: LabelNutrient[];
  vitamins_and_minerals?: LabelNutrient[];
}`,signature:{properties:[{key:"energy_amount",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0}},{key:"other",value:{name:"Array",elements:[{name:"intersection",raw:`Omit<Nutrient, "amount"> & {
  amount: number | null;
  declaredAmount?: string;
}`,elements:[{name:"Omit",elements:[{name:"signature",type:"object",raw:`{
  name: string;
  amount: number;
  unit: string | null;
  daily_recommended_intake: number | null; // %DV already (0-100); if null, hide
  is_bold: boolean;
  level: number; // 0, 1, 2... indenting level
}`,signature:{properties:[{key:"name",value:{name:"string",required:!0}},{key:"amount",value:{name:"number",required:!0}},{key:"unit",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}},{key:"daily_recommended_intake",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0}},{key:"is_bold",value:{name:"boolean",required:!0}},{key:"level",value:{name:"number",required:!0}}]}},{name:"literal",value:'"amount"'}],raw:'Omit<Nutrient, "amount">'},{name:"signature",type:"object",raw:`{
  amount: number | null;
  declaredAmount?: string;
}`,signature:{properties:[{key:"amount",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0}},{key:"declaredAmount",value:{name:"string",required:!1}}]}}]}],raw:"LabelNutrient[]",required:!0}},{key:"vitamins_and_minerals",value:{name:"Array",elements:[{name:"intersection",raw:`Omit<Nutrient, "amount"> & {
  amount: number | null;
  declaredAmount?: string;
}`,elements:[{name:"Omit",elements:[{name:"signature",type:"object",raw:`{
  name: string;
  amount: number;
  unit: string | null;
  daily_recommended_intake: number | null; // %DV already (0-100); if null, hide
  is_bold: boolean;
  level: number; // 0, 1, 2... indenting level
}`,signature:{properties:[{key:"name",value:{name:"string",required:!0}},{key:"amount",value:{name:"number",required:!0}},{key:"unit",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}},{key:"daily_recommended_intake",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0}},{key:"is_bold",value:{name:"boolean",required:!0}},{key:"level",value:{name:"number",required:!0}}]}},{name:"literal",value:'"amount"'}],raw:'Omit<Nutrient, "amount">'},{name:"signature",type:"object",raw:`{
  amount: number | null;
  declaredAmount?: string;
}`,signature:{properties:[{key:"amount",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0}},{key:"declaredAmount",value:{name:"string",required:!1}}]}}]}],raw:"LabelNutrient[]",required:!1}}]}}]},description:""},recipeLayout:{required:!1,tsType:{name:"boolean"},description:"Compact Nutrition Facts artwork for recipe reports.",defaultValue:{value:"false",computed:!1}},className:{defaultValue:{value:'""',computed:!1},required:!1},pdcaasChecked:{defaultValue:{value:"false",computed:!1},required:!1}}};export{N};
