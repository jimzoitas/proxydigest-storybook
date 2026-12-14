import{j as a,r as y}from"./iframe-BaLKXTVZ.js";import{B as n,a as f}from"./badge-CewZyeA2.js";import{C as x}from"./badge.stories-CrMnagdU.js";import{I as S}from"./icon-BRTmQYrF.js";import{L as b}from"./layers-BWK2TmGW.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-Dag6_9tZ.js";import"./createLucideIcon-DNtxnA9F.js";import"./useRender-o7cvgOlP.js";import"./useRenderElement-DAEH321m.js";const u=["default","secondary","count","destructive","danger-soft","categorical-violet","outline","reverse","information","warning","success","ai","creator","admin","editor","viewer"],v=[["slate","Solid"],["blue","Liquid"],["purple","Semi-solid"],["sky","Gas"]],B=[["orange","Thermal"],["sky","Cooling"],["violet","Size"],["cyan","Mixing"],["amber","Texture"],["fuchsia","Coating"],["pink","Filling"],["lime","Biochemical"],["teal","Separation"],["slate","Other"]],P={title:"Design System Package/Badge",component:n,parameters:{controls:{include:["variant","categoryTone","size","layout","children"]}},args:{variant:"default",size:"default",layout:"label",children:"Draft"},argTypes:{variant:{control:"select",options:u,description:"Use danger-soft for exclusions, categorical-violet for metadata such as religious compliance, and secondary for recipe references. AI uses the theme's gradient for quick-action status labels."},categoryTone:{if:{arg:"variant",eq:"outline"},control:"select",options:[void 0,...v.map(([e])=>e)],description:"Colours an outline badge's text and border. Omit for a neutral label."},size:{control:"inline-radio",options:["default","small"]},layout:{control:"inline-radio",options:["label","action"]},children:{control:"text"}},render:e=>a.jsx(j,{...e},`${e.variant}-${e.categoryTone}-${e.size}-${e.layout}-${String(e.children)}`)},o={},i={name:"AI status",args:{variant:"ai",children:"Coming soon"}},c={args:{variant:"secondary",size:"small",children:"V-200"}},d={args:{variant:"count",children:"2 selected"}},l={name:"Target specification chips",render:()=>a.jsxs("div",{className:"pf-badge-story-row",children:[a.jsx(n,{variant:"success",children:"Oats"}),a.jsx(n,{variant:"danger-soft",children:"Gluten"}),a.jsx(n,{variant:"warning",children:"Peanuts"}),a.jsx(n,{variant:"information",children:"Vegan"}),a.jsx(n,{variant:"categorical-violet",children:"Halal"}),a.jsx(n,{variant:"secondary",children:"Oven"})]})},m={render:e=>a.jsx("div",{className:"pf-badge-story-row",children:u.map(r=>a.jsx(n,{...e,variant:r,children:r},r))})},s={parameters:{controls:{include:["size"]}},render:({size:e})=>a.jsxs("div",{className:"pf-badge-story-row",children:[v.map(([r,g])=>a.jsx(n,{size:e,variant:"outline",categoryTone:r,children:g},r)),a.jsx(n,{size:e,variant:"outline",children:"Unknown"})]})},t={parameters:{controls:{disable:!0}},render:()=>a.jsx("div",{className:"pf-badge-story-row",children:B.map(([e,r])=>a.jsx(x,{tone:e,className:"pf-badge-story-swatch",children:r},e))})},p={args:{variant:"secondary",children:"Oat cracker"},render:({children:e,...r})=>a.jsxs(n,{...r,children:[a.jsx(S,{size:"extra-small",children:a.jsx(b,{})}),e]})};function j({children:e,...r}){const[g,h]=y.useState(!1);return g?a.jsx("output",{children:"Removed"}):a.jsxs(n,{...r,children:[e,r.layout==="action"&&a.jsx(f,{"aria-label":`Remove ${String(e)}`,onClick:()=>h(!0)})]})}o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "AI status",
  args: {
    variant: "ai",
    children: "Coming soon"
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    size: "small",
    children: "V-200"
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "count",
    children: "2 selected"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Target specification chips",
  render: () => <div className="pf-badge-story-row">
      <Badge variant="success">Oats</Badge>
      <Badge variant="danger-soft">Gluten</Badge>
      <Badge variant="warning">Peanuts</Badge>
      <Badge variant="information">Vegan</Badge>
      <Badge variant="categorical-violet">Halal</Badge>
      <Badge variant="secondary">Oven</Badge>
    </div>
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-badge-story-row">
      {variants.map(variant => <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>)}
    </div>
}`,...m.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["size"]
    }
  },
  render: ({
    size
  }) => <div className="pf-badge-story-row">
      {physicalStates.map(([tone, label]) => <Badge key={tone} size={size} variant="outline" categoryTone={tone}>
          {label}
        </Badge>)}
      <Badge size={size} variant="outline">
        Unknown
      </Badge>
    </div>
}`,...s.parameters?.docs?.source},description:{story:"A written state accompanies each colour. An unknown state uses the neutral outline.",...s.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-badge-story-row">
      {processFamilies.map(([tone, label]) => <CategorySwatch key={tone} tone={tone} className="pf-badge-story-swatch">
          {label}
        </CategorySwatch>)}
    </div>
}`,...t.parameters?.docs?.source},description:{story:"Use the same family names and tones for graph nodes and their legend.",...t.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const L=["Playground","AiStatus","SmallMetadata","SelectionCount","TargetSpecification","Variants","CategoryTones","CategorySwatches","WithIcon"];export{i as AiStatus,t as CategorySwatches,s as CategoryTones,o as Playground,d as SelectionCount,c as SmallMetadata,l as TargetSpecification,m as Variants,p as WithIcon,L as __namedExportsOrder,P as default};
