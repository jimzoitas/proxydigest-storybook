import{j as r,r as h}from"./iframe-5YWdLWvk.js";import{u as y}from"./useRender-B-ACZuby.js";import{c as m}from"./cn-M6QGW1UD.js";import{X as x}from"./x-1QwISPkM.js";import{m as b}from"./useRenderElement-CiA_NMPE.js";import{I as j}from"./icon-Dx4DytJ_.js";import{L as S}from"./layers-CDyHm0vh.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-B7TwRUtu.js";function d({variant:e="default",size:a="default",layout:t="label",render:l,className:g,ref:v,...f}){return y({defaultTagName:"span",render:l,ref:v,state:{variant:e,size:a,layout:t},props:b({className:m("pf-badge",g)},f)})}function u({className:e,type:a="button",...t}){return r.jsx("button",{type:a,className:m("pf-badge-remove",e),...t,children:r.jsx(x,{"aria-hidden":"true",className:"pf-badge-remove-icon"})})}u.__docgenInfo={description:'A separate remove button inside a `layout="action"` badge.',methods:[],displayName:"BadgeRemove",props:{"aria-label":{required:!0,tsType:{name:"string"},description:'Names the value it removes, e.g. "Remove Oat drinks".'},type:{defaultValue:{value:'"button"',computed:!1},required:!1}}};const p=["default","secondary","count","destructive","outline","reverse","information","warning","success","creator","admin","editor","viewer"],_={title:"Design System Package/Badge",component:d,parameters:{controls:{include:["variant","size","layout","children"]}},args:{variant:"default",size:"default",layout:"label",children:"Draft"},argTypes:{variant:{control:"select",options:p,description:"Information, warning and success use a medium label weight with a fill for each status."},size:{control:"inline-radio",options:["default","small"]},layout:{control:"inline-radio",options:["label","action"]},children:{control:"text"}},render:e=>r.jsx(R,{...e},`${e.variant}-${e.size}-${e.layout}-${String(e.children)}`)},s={},n={args:{variant:"secondary",size:"small",children:"V-200"}},o={args:{variant:"count",children:"2 selected"}},i={render:e=>r.jsx("div",{className:"pf-badge-story-row",children:p.map(a=>r.jsx(d,{...e,variant:a,children:a},a))})},c={args:{variant:"secondary",children:"Oat cracker"},render:({children:e,...a})=>r.jsxs(d,{...a,children:[r.jsx(j,{size:"extra-small",children:r.jsx(S,{})}),e]})};function R({children:e,...a}){const[t,l]=h.useState(!1);return t?r.jsx("output",{children:"Removed"}):r.jsxs(d,{...a,children:[e,a.layout==="action"&&r.jsx(u,{"aria-label":`Remove ${String(e)}`,onClick:()=>l(!0)})]})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    size: "small",
    children: "V-200"
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};const C=["Playground","SmallMetadata","SelectionCount","Variants","WithIcon"];export{s as Playground,o as SelectionCount,n as SmallMetadata,i as Variants,c as WithIcon,C as __namedExportsOrder,_ as default};
