import{j as a,r as p}from"./iframe-V06HJdK_.js";import{B as d,a as g}from"./badge-DwJd1KLT.js";import{I as v}from"./icon-5JchRHlo.js";import{L as h}from"./layers-Df6hKjnh.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-DpbXPDyf.js";import"./useRenderElement-BlP6vld-.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-DmWMbhe0.js";import"./createLucideIcon-DPWUeVTS.js";const l=["default","secondary","count","destructive","outline","reverse","information","warning","success","ai","creator","admin","editor","viewer"],A={title:"Design System Package/Badge",component:d,parameters:{controls:{include:["variant","size","layout","children"]}},args:{variant:"default",size:"default",layout:"label",children:"Draft"},argTypes:{variant:{control:"select",options:l,description:"Information, warning, success and AI use a medium label weight. AI uses the theme's gradient for quick-action status labels."},size:{control:"inline-radio",options:["default","small"]},layout:{control:"inline-radio",options:["label","action"]},children:{control:"text"}},render:e=>a.jsx(y,{...e},`${e.variant}-${e.size}-${e.layout}-${String(e.children)}`)},s={},n={name:"AI status",args:{variant:"ai",children:"Coming soon"}},t={args:{variant:"secondary",size:"small",children:"V-200"}},o={args:{variant:"count",children:"2 selected"}},i={render:e=>a.jsx("div",{className:"pf-badge-story-row",children:l.map(r=>a.jsx(d,{...e,variant:r,children:r},r))})},c={args:{variant:"secondary",children:"Oat cracker"},render:({children:e,...r})=>a.jsxs(d,{...r,children:[a.jsx(v,{size:"extra-small",children:a.jsx(h,{})}),e]})};function y({children:e,...r}){const[m,u]=p.useState(!1);return m?a.jsx("output",{children:"Removed"}):a.jsxs(d,{...r,children:[e,r.layout==="action"&&a.jsx(g,{"aria-label":`Remove ${String(e)}`,onClick:()=>u(!0)})]})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "AI status",
  args: {
    variant: "ai",
    children: "Coming soon"
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    size: "small",
    children: "V-200"
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "count",
    children: "2 selected"
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-badge-story-row">
      {variants.map(variant => <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>)}
    </div>
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};const C=["Playground","AiStatus","SmallMetadata","SelectionCount","Variants","WithIcon"];export{n as AiStatus,s as Playground,o as SelectionCount,t as SmallMetadata,i as Variants,c as WithIcon,C as __namedExportsOrder,A as default};
