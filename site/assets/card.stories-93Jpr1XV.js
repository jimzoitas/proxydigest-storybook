import{j as e}from"./iframe-C9cf-w0u.js";import{C as u,a as l,b as g,c as f,d as x,e as h}from"./card-BRZAmJKH.js";import{B as j}from"./button-Dtq7eBGb.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-yNoMn6AN.js";import"./useRenderElement-Zvaqxior.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-D55vlbhT.js";import"./Button-CLdYgmad.js";import"./useButton-PoXV5sUx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CRSTQx_I.js";import"./createLucideIcon-DY0u1_Rk.js";const A={title:"Design System Package/Card",component:u,parameters:{controls:{include:["children","appearance","surface"]}},args:{children:"Related recipe information.",appearance:"raised"},argTypes:{children:{control:"text"},appearance:{control:"inline-radio",options:["raised","outlined","flat"]},surface:{control:"inline-radio",options:["raised","muted","amber","blue","mint","rose"]}},render:({children:a,...p})=>e.jsxs(u,{...p,className:"pf-card-story-frame",children:[e.jsxs(l,{children:[e.jsx(g,{render:e.jsx("h2",{}),children:"Oat drink"}),e.jsx(f,{children:"Recipe overview"})]}),e.jsx(x,{children:a}),e.jsx(h,{children:e.jsx(j,{children:"Open recipe"})})]})},s={},o={args:{surface:"muted"}},t={args:{surface:"amber"}},n={args:{surface:"blue"}},c={args:{surface:"mint"}},d={args:{surface:"rose"}},r={render:()=>e.jsx(e.Fragment,{children:[["mint","Must include"],["rose","Must not include"],["amber","Exclude major allergens"]].map(([a,p])=>e.jsx(u,{surface:a,className:"pf-card-story-frame",children:e.jsx(l,{children:e.jsx(g,{render:e.jsx("h2",{}),children:p})})},a))})},i={args:{appearance:"outlined"}},m={args:{appearance:"flat"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "muted"
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "amber"
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "blue"
  }
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "mint"
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "rose"
  }
}`,...d.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <>
      {([["mint", "Must include"], ["rose", "Must not include"], ["amber", "Exclude major allergens"]] as const).map(([surface, label]) => <Card key={surface} surface={surface} className="pf-card-story-frame">
          <CardHeader>
            <CardTitle render={<h2 />}>{label}</CardTitle>
          </CardHeader>
        </Card>)}
    </>
}`,...r.parameters?.docs?.source},description:{story:"Editable rules use full light tints and softened dark tints. Read-only rules use the default surface.",...r.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "outlined"
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "flat"
  }
}`,...m.parameters?.docs?.source}}};const D=["Playground","Muted","Amber","Blue","Mint","Rose","IngredientRules","Outlined","Flat"];export{t as Amber,n as Blue,m as Flat,r as IngredientRules,c as Mint,o as Muted,i as Outlined,s as Playground,d as Rose,D as __namedExportsOrder,A as default};
