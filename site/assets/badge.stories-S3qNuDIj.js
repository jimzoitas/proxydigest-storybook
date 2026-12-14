import{j as e,r as S}from"./iframe-C1Uw95A1.js";import{B as n,a as B}from"./badge-Dux2WYMv.js";import{C as j}from"./badge.stories-CxU22Bng.js";import{I as w}from"./icon-BRwHVv12.js";import{L as R}from"./layers-Ca1mwF5X.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-Cx08cQLX.js";import"./createLucideIcon-Behdp28i.js";import"./useRender-9fAATvTv.js";import"./useRenderElement-BOUFbijY.js";const h=["default","secondary","count","destructive","danger-soft","categorical-violet","outline","reverse","information","warning","success","ai","creator","admin","editor","viewer"],f=[["slate","Solid"],["blue","Liquid"],["purple","Semi-solid"],["sky","Gas"]],C=[["orange","Thermal"],["sky","Cooling"],["violet","Size"],["cyan","Mixing"],["amber","Texture"],["fuchsia","Coating"],["pink","Filling"],["lime","Biochemical"],["teal","Separation"],["slate","Other"]],U={title:"Design System Package/Badge",component:n,parameters:{controls:{include:["variant","categoryTone","size","layout","children"]}},args:{variant:"default",size:"default",layout:"label",children:"Draft"},argTypes:{variant:{control:"select",options:h,description:"Use danger-soft for exclusions, categorical-violet for metadata such as religious compliance, and secondary for recipe references. AI uses the theme's gradient for quick-action status labels."},categoryTone:{if:{arg:"variant",eq:"outline"},control:"select",options:[void 0,...f.map(([a])=>a)],description:"Colours an outline badge's text and border. Omit for a neutral label."},size:{control:"inline-radio",options:["default","small"]},layout:{control:"inline-radio",options:["label","action"]},children:{control:"text"}},render:a=>e.jsx(u,{...a},`${a.variant}-${a.categoryTone}-${a.size}-${a.layout}-${String(a.children)}`)},i={},s={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(u,{variant:"secondary",layout:"action",children:"Draft"}),e.jsx(u,{variant:"secondary",layout:"action",removeIntent:"destructive",children:"Saved"}),e.jsx(u,{variant:"secondary",layout:"action",removeIntent:"destructive",removeDisabled:!0,children:"Read only"})]})},c={name:"AI status",args:{variant:"ai",children:"Coming soon"}},d={args:{variant:"secondary",size:"small",children:"V-200"}},l={args:{variant:"count",children:"2 selected"}},m={name:"Target specification chips",render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(n,{variant:"success",children:"Oats"}),e.jsx(n,{variant:"danger-soft",children:"Gluten"}),e.jsx(n,{variant:"warning",children:"Peanuts"}),e.jsx(n,{variant:"information",children:"Vegan"}),e.jsx(n,{variant:"categorical-violet",children:"Halal"}),e.jsx(n,{variant:"secondary",children:"Oven"})]})},p={render:a=>e.jsx("div",{className:"pf-badge-story-row",children:h.map(r=>e.jsx(n,{...a,variant:r,children:r},r))})},t={parameters:{controls:{include:["size"]}},render:({size:a})=>e.jsxs("div",{className:"pf-badge-story-row",children:[f.map(([r,v])=>e.jsx(n,{size:a,variant:"outline",categoryTone:r,children:v},r)),e.jsx(n,{size:a,variant:"outline",children:"Unknown"})]})},o={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-badge-story-row",children:C.map(([a,r])=>e.jsx(j,{tone:a,className:"pf-badge-story-swatch",children:r},a))})},g={args:{variant:"secondary",children:"Oat cracker"},render:({children:a,...r})=>e.jsxs(n,{...r,children:[e.jsx(w,{size:"extra-small",children:e.jsx(R,{})}),a]})};function u({children:a,removeIntent:r,removeDisabled:v,...y}){const[b,x]=S.useState(!1);return b?e.jsx("output",{children:"Removed"}):e.jsxs(n,{...y,children:[a,y.layout==="action"&&e.jsx(B,{"aria-label":`Remove ${String(a)}`,intent:r,disabled:v,onClick:()=>x(!0)})]})}i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-badge-story-row">
      <RemovableBadge variant="secondary" layout="action">
        Draft
      </RemovableBadge>
      <RemovableBadge variant="secondary" layout="action" removeIntent="destructive">
        Saved
      </RemovableBadge>
      <RemovableBadge variant="secondary" layout="action" removeIntent="destructive" removeDisabled>
        Read only
      </RemovableBadge>
    </div>
}`,...s.parameters?.docs?.source},description:{story:"Only the X changes intent. Removing a draft is local, while removing a saved value persists immediately.",...s.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "AI status",
  args: {
    variant: "ai",
    children: "Coming soon"
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    size: "small",
    children: "V-200"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "count",
    children: "2 selected"
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Target specification chips",
  render: () => <div className="pf-badge-story-row">
      <Badge variant="success">Oats</Badge>
      <Badge variant="danger-soft">Gluten</Badge>
      <Badge variant="warning">Peanuts</Badge>
      <Badge variant="information">Vegan</Badge>
      <Badge variant="categorical-violet">Halal</Badge>
      <Badge variant="secondary">Oven</Badge>
    </div>
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-badge-story-row">
      {variants.map(variant => <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>)}
    </div>
}`,...p.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source},description:{story:"A written state accompanies each colour. An unknown state uses the neutral outline.",...t.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source},description:{story:"Use the same family names and tones for graph nodes and their legend.",...o.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};const q=["Playground","RemovalIntents","AiStatus","SmallMetadata","SelectionCount","TargetSpecification","Variants","CategoryTones","CategorySwatches","WithIcon"];export{c as AiStatus,o as CategorySwatches,t as CategoryTones,i as Playground,s as RemovalIntents,l as SelectionCount,d as SmallMetadata,m as TargetSpecification,p as Variants,g as WithIcon,q as __namedExportsOrder,U as default};
