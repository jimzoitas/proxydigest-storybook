import{j as r}from"./iframe-B69oMrzx.js";import{e as f,T as u,a as c,b as n,c as y,d as p}from"./table-B58uUPS5.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";const g="group-data-display-color-fill-chart-anchor-default",d=["group-data-display-color-fill-chart-comparison-1","group-data-display-color-fill-chart-comparison-3","group-data-display-color-fill-chart-comparison-5","group-data-display-color-fill-chart-comparison-4","group-data-display-color-fill-chart-comparison-8","group-data-display-color-fill-chart-comparison-7","group-data-display-color-fill-chart-comparison-9","group-data-display-color-fill-chart-comparison-10","group-data-display-color-fill-chart-comparison-2","group-data-display-color-fill-chart-comparison-6"];function C(a){const e=typeof document>"u"?void 0:getComputedStyle(document.documentElement),l=t=>e?.getPropertyValue(`--${t}`).trim()??"";return{anchor:l(g),targets:Array.from({length:a},(t,h)=>l(d[h%d.length]).toUpperCase())}}const o=a=>`var(--${a})`,v=Object.freeze([o("group-data-display-color-fill-chart-flavor-family-1"),o("group-data-display-color-fill-chart-flavor-family-2"),o("group-data-display-color-fill-chart-flavor-family-3"),o("group-data-display-color-fill-chart-flavor-family-4"),o("group-data-display-color-fill-chart-flavor-family-5"),o("group-data-display-color-fill-chart-flavor-family-6"),o("group-data-display-color-fill-chart-flavor-family-7"),o("group-data-display-color-fill-chart-flavor-family-8")]),T={title:"Design System Package/Data display/Chart palettes",parameters:{docs:{description:{component:"Family marks use lexicon order across filters and recipes. Comparison marks follow recipe order. Pair each color with a visible name and keep the comparison strokes distinct from the anchor."}}}};function m({title:a,entries:e}){return r.jsxs(f,{"aria-label":a,children:[r.jsx(u,{children:r.jsxs(c,{children:[r.jsx(n,{children:a}),r.jsx(n,{children:"Fill"})]})}),r.jsx(y,{children:e.map(({name:l,color:t})=>r.jsxs(c,{children:[r.jsx(p,{children:l}),r.jsx(p,{children:r.jsx("svg",{width:"100%",height:"1em","aria-hidden":"true",children:r.jsx("rect",{width:"100%",height:"100%",fill:t})})})]},l))})]})}const i={render:()=>r.jsx(m,{title:"Flavor family",entries:v.map((a,e)=>({name:["Nutty","Roasted","Cereal","Spiced","Fresh","Fruity","Green","Floral"][e],color:a}))})},s={render:()=>{const{anchor:a,targets:e}=C(10);return r.jsx(m,{title:"Recipe",entries:[{name:"Anchor",color:a},...e.map((l,t)=>({name:`Comparison ${t+1}`,color:l}))]})}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Palette title="Flavor family" entries={flavorFamilyColors.map((color, i) => ({
    name: ["Nutty", "Roasted", "Cereal", "Spiced", "Fresh", "Fruity", "Green", "Floral"][i],
    color
  }))} />
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const {
      anchor,
      targets
    } = getComparisonChartColors(10);
    return <Palette title="Recipe" entries={[{
      name: "Anchor",
      color: anchor
    }, ...targets.map((color, i) => ({
      name: \`Comparison \${i + 1}\`,
      color
    }))]} />;
  }
}`,...s.parameters?.docs?.source}}};const P=["FlavorFamilies","RecipeComparisons"];export{i as FlavorFamilies,s as RecipeComparisons,P as __namedExportsOrder,T as default};
