import{j as e,r as h}from"./iframe-D1XMXMVg.js";import{C as l,a as f,b as x,d as b,c as j,e as C}from"./card-B59SU8mA.js";import{B as S}from"./button-CWs6OIsE.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-Dg6aJJUH.js";import"./useRenderElement-CzH-KrP4.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-CCp40pjA.js";import"./Button-DnWkI3qD.js";import"./useButton-BeMChHjb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dl40CZxV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-PjsXSpuq.js";import"./createLucideIcon-C-nU_vCi.js";const I={title:"Design System Package/Card",component:l,parameters:{controls:{include:["children","appearance","surface"]}},args:{children:"Related recipe information.",appearance:"raised"},argTypes:{children:{control:"text"},appearance:{control:"inline-radio",options:["raised","outlined","flat"]},surface:{control:"inline-radio",options:["raised","muted","amber","blue","mint","rose"]}},render:({children:a,...r})=>e.jsxs(l,{...r,className:"pf-card-story-frame",children:[e.jsxs(f,{children:[e.jsx(x,{render:e.jsx("h2",{}),children:"Oat drink"}),e.jsx(b,{children:"Recipe overview"})]}),e.jsx(j,{children:a}),e.jsx(C,{children:e.jsx(S,{children:"Open recipe"})})]})},o={},t={args:{surface:"muted"}},c={args:{surface:"amber"}},d={args:{surface:"blue"}},i={args:{surface:"mint"}},p={args:{surface:"rose"}},s={render:()=>e.jsx(e.Fragment,{children:[["mint","Must include"],["rose","Must not include"],["amber","Exclude major allergens"]].map(([a,r])=>e.jsx(l,{surface:a,className:"pf-card-story-frame",children:e.jsx(f,{children:e.jsx(x,{render:e.jsx("h2",{}),children:r})})},a))})},u={args:{appearance:"outlined"}},m={args:{appearance:"flat"}},n={render:function(){const[r,g]=h.useState(!1);return e.jsxs("div",{children:[e.jsx(l,{render:e.jsx("button",{type:"button"}),interaction:"disclosure","aria-expanded":r,onClick:()=>g(!r),children:e.jsx("span",{children:"Choose a prompt"})}),r&&e.jsx("p",{children:"Start from a recipe brief or a finished product."})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "muted"
  }
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "amber"
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "blue"
  }
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "mint"
  }
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "rose"
  }
}`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <>
      {([["mint", "Must include"], ["rose", "Must not include"], ["amber", "Exclude major allergens"]] as const).map(([surface, label]) => <Card key={surface} surface={surface} className="pf-card-story-frame">
          <CardHeader>
            <CardTitle render={<h2 />}>{label}</CardTitle>
          </CardHeader>
        </Card>)}
    </>
}`,...s.parameters?.docs?.source},description:{story:"Editable rules use full light tints and softened dark tints. Read-only rules use the default surface.",...s.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "outlined"
  }
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "flat"
  }
}`,...m.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: function DisclosureExample() {
    const [expanded, setExpanded] = useState(false);
    return <div>
        <Card render={<button type="button" />} interaction="disclosure" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          <span>Choose a prompt</span>
        </Card>
        {expanded && <p>Start from a recipe brief or a finished product.</p>}
      </div>;
  }
}`,...n.parameters?.docs?.source},description:{story:"The button owns disclosure state. Focus and selection remain visible together.",...n.parameters?.docs?.description}}};const _=["Playground","Muted","Amber","Blue","Mint","Rose","IngredientRules","Outlined","Flat","Disclosure"];export{c as Amber,d as Blue,n as Disclosure,m as Flat,s as IngredientRules,i as Mint,t as Muted,u as Outlined,o as Playground,p as Rose,_ as __namedExportsOrder,I as default};
