import{j as a,r as p}from"./iframe-DYGtioNv.js";import{B as r,a as v}from"./badge-CQqFSAsv.js";import{I as f}from"./icon-ZeIAIOMe.js";import{L as h}from"./layers-Bs83AzH9.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-m2p9NyBC.js";import"./createLucideIcon-B30igjAy.js";import"./useRender-BbLL4HO0.js";import"./useRenderElement-DR3yhRnt.js";const m=["default","secondary","count","destructive","danger-soft","categorical-violet","outline","reverse","information","warning","success","ai","creator","admin","editor","viewer"],V={title:"Design System Package/Badge",component:r,parameters:{controls:{include:["variant","size","layout","children"]}},args:{variant:"default",size:"default",layout:"label",children:"Draft"},argTypes:{variant:{control:"select",options:m,description:"Use danger-soft for exclusions, categorical-violet for metadata such as religious compliance, and secondary for recipe references. AI uses the theme's gradient for quick-action status labels."},size:{control:"inline-radio",options:["default","small"]},layout:{control:"inline-radio",options:["label","action"]},children:{control:"text"}},render:e=>a.jsx(x,{...e},`${e.variant}-${e.size}-${e.layout}-${String(e.children)}`)},s={},t={name:"AI status",args:{variant:"ai",children:"Coming soon"}},o={args:{variant:"secondary",size:"small",children:"V-200"}},i={args:{variant:"count",children:"2 selected"}},c={name:"Target specification chips",render:()=>a.jsxs("div",{className:"pf-badge-story-row",children:[a.jsx(r,{variant:"success",children:"Oats"}),a.jsx(r,{variant:"danger-soft",children:"Gluten"}),a.jsx(r,{variant:"warning",children:"Peanuts"}),a.jsx(r,{variant:"information",children:"Vegan"}),a.jsx(r,{variant:"categorical-violet",children:"Halal"}),a.jsx(r,{variant:"secondary",children:"Oven"})]})},d={render:e=>a.jsx("div",{className:"pf-badge-story-row",children:m.map(n=>a.jsx(r,{...e,variant:n,children:n},n))})},l={args:{variant:"secondary",children:"Oat cracker"},render:({children:e,...n})=>a.jsxs(r,{...n,children:[a.jsx(f,{size:"extra-small",children:a.jsx(h,{})}),e]})};function x({children:e,...n}){const[g,u]=p.useState(!1);return g?a.jsx("output",{children:"Removed"}):a.jsxs(r,{...n,children:[e,n.layout==="action"&&a.jsx(v,{"aria-label":`Remove ${String(e)}`,onClick:()=>u(!0)})]})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "AI status",
  args: {
    variant: "ai",
    children: "Coming soon"
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    size: "small",
    children: "V-200"
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "count",
    children: "2 selected"
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Target specification chips",
  render: () => <div className="pf-badge-story-row">
      <Badge variant="success">Oats</Badge>
      <Badge variant="danger-soft">Gluten</Badge>
      <Badge variant="warning">Peanuts</Badge>
      <Badge variant="information">Vegan</Badge>
      <Badge variant="categorical-violet">Halal</Badge>
      <Badge variant="secondary">Oven</Badge>
    </div>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-badge-story-row">
      {variants.map(variant => <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>)}
    </div>
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    children: "Oat cracker"
  },
  render: ({
    children,
    ...args
  }) => <Badge {...args}>
      <Icon size="extra-small">
        <Layers />
      </Icon>
      {children}
    </Badge>
}`,...l.parameters?.docs?.source}}};const A=["Playground","AiStatus","SmallMetadata","SelectionCount","TargetSpecification","Variants","WithIcon"];export{t as AiStatus,s as Playground,i as SelectionCount,o as SmallMetadata,c as TargetSpecification,d as Variants,l as WithIcon,A as __namedExportsOrder,V as default};
