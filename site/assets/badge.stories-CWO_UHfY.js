import{j as r,r as y}from"./iframe-Bz6VlTM5.js";import{u as x}from"./useRender-zLFmNrWK.js";import{c as u}from"./cn-M6QGW1UD.js";import{X as b}from"./x-YVFBp9d5.js";import{m as S}from"./useRenderElement-Yh9uWtZ9.js";import{I as j}from"./icon-BBvQu4wq.js";import{L as I}from"./layers-CTimNlq6.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-DN0Yxi88.js";function l({variant:e="default",size:a="default",layout:s="label",render:m,className:v,ref:f,...h}){return x({defaultTagName:"span",render:m,ref:f,state:{variant:e,size:a,layout:s},props:S({className:u("pf-badge",v)},h)})}function p({className:e,type:a="button",...s}){return r.jsx("button",{type:a,className:u("pf-badge-remove",e),...s,children:r.jsx(b,{"aria-hidden":"true",className:"pf-badge-remove-icon"})})}p.__docgenInfo={description:'A separate remove button inside a `layout="action"` badge.',methods:[],displayName:"BadgeRemove",props:{"aria-label":{required:!0,tsType:{name:"string"},description:'Names the value it removes, e.g. "Remove Oat drinks".'},type:{defaultValue:{value:'"button"',computed:!1},required:!1}}};const g=["default","secondary","count","destructive","outline","reverse","information","warning","success","ai","creator","admin","editor","viewer"],P={title:"Design System Package/Badge",component:l,parameters:{controls:{include:["variant","size","layout","children"]}},args:{variant:"default",size:"default",layout:"label",children:"Draft"},argTypes:{variant:{control:"select",options:g,description:"Information, warning, success and AI use a medium label weight. AI uses the theme's gradient for quick-action status labels."},size:{control:"inline-radio",options:["default","small"]},layout:{control:"inline-radio",options:["label","action"]},children:{control:"text"}},render:e=>r.jsx(R,{...e},`${e.variant}-${e.size}-${e.layout}-${String(e.children)}`)},n={},t={name:"AI status",args:{variant:"ai",children:"Coming soon"}},o={args:{variant:"secondary",size:"small",children:"V-200"}},i={args:{variant:"count",children:"2 selected"}},c={render:e=>r.jsx("div",{className:"pf-badge-story-row",children:g.map(a=>r.jsx(l,{...e,variant:a,children:a},a))})},d={args:{variant:"secondary",children:"Oat cracker"},render:({children:e,...a})=>r.jsxs(l,{...a,children:[r.jsx(j,{size:"extra-small",children:r.jsx(I,{})}),e]})};function R({children:e,...a}){const[s,m]=y.useState(!1);return s?r.jsx("output",{children:"Removed"}):r.jsxs(l,{...a,children:[e,a.layout==="action"&&r.jsx(p,{"aria-label":`Remove ${String(e)}`,onClick:()=>m(!0)})]})}n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
  render: args => <div className="pf-badge-story-row">
      {variants.map(variant => <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>)}
    </div>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const _=["Playground","AiStatus","SmallMetadata","SelectionCount","Variants","WithIcon"];export{t as AiStatus,n as Playground,i as SelectionCount,o as SmallMetadata,c as Variants,d as WithIcon,_ as __namedExportsOrder,P as default};
