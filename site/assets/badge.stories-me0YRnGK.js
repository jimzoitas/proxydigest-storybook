import{j as e,r as S}from"./iframe-CABWBNJJ.js";import{B as r,a as j}from"./badge-JM-FPlzL.js";import{C as w}from"./badge.stories-BfmIbZz0.js";import{I as T}from"./icon-4Q4lMzfy.js";import{L as I}from"./layers-DKTs27Cn.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-nUUN07Bz.js";import"./createLucideIcon-nHkx2WRH.js";import"./useRender-DJrrL-5Q.js";import"./useRenderElement-B4OUdIAd.js";const f=["default","secondary","count","destructive","danger-soft","categorical-violet","outline","reverse","information","warning","success","ai","creator","admin","editor","viewer"],b=[["slate","Solid"],["blue","Liquid"],["purple","Semi-solid"],["sky","Gas"]],R=[["orange","Thermal"],["sky","Cooling"],["violet","Size"],["cyan","Mixing"],["amber","Texture"],["fuchsia","Coating"],["pink","Filling"],["lime","Biochemical"],["teal","Separation"],["slate","Other"]],M={title:"Design System Package/Badge",component:r,parameters:{controls:{include:["variant","categoryTone","size","layout","children"]}},args:{variant:"default",size:"default",layout:"label",children:"Draft"},argTypes:{variant:{control:"select",options:f,description:"Use danger-soft for exclusions, categorical-violet for metadata such as religious compliance, and secondary for recipe references. AI uses the theme's gradient for quick-action status labels."},categoryTone:{if:{arg:"variant",eq:"outline"},control:"select",options:[void 0,...b.map(([a])=>a),"amber","emerald"],description:"Colours an outline badge's text and border. Omit for a neutral label."},size:{control:"inline-radio",options:["default","small"]},layout:{control:"inline-radio",options:["label","action"]},children:{control:"text"}},render:a=>e.jsx(v,{...a},`${a.variant}-${a.categoryTone}-${a.size}-${a.layout}-${String(a.children)}`)},c={},s={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(v,{variant:"secondary",layout:"action",children:"Draft"}),e.jsx(v,{variant:"secondary",layout:"action",removeIntent:"destructive",children:"Saved"}),e.jsx(v,{variant:"secondary",layout:"action",removeIntent:"destructive",removeDisabled:!0,children:"Read only"})]})},d={name:"AI status",args:{variant:"ai",children:"Coming soon"}},l={args:{variant:"secondary",size:"small",children:"V-200"}},m={args:{variant:"count",children:"2 selected"}},g={name:"Target specification chips",render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(r,{variant:"success",children:"Oats"}),e.jsx(r,{variant:"danger-soft",children:"Gluten"}),e.jsx(r,{variant:"warning",children:"Peanuts"}),e.jsx(r,{variant:"information",children:"Vegan"}),e.jsx(r,{variant:"categorical-violet",children:"Halal"}),e.jsx(r,{variant:"secondary",children:"Oven"})]})},u={render:a=>e.jsx("div",{className:"pf-badge-story-row",children:f.map(n=>e.jsx(r,{...a,variant:n,children:n},n))})},t={parameters:{controls:{include:["size"]}},render:({size:a})=>e.jsxs("div",{className:"pf-badge-story-row",children:[b.map(([n,y])=>e.jsx(r,{size:a,variant:"outline",categoryTone:n,children:y},n)),e.jsx(r,{size:a,variant:"outline",children:"Unknown"})]})},o={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(r,{variant:"success",children:"Final"}),e.jsx(r,{variant:"outline",categoryTone:"amber",children:"Byproduct"}),e.jsx(r,{variant:"outline",categoryTone:"emerald",children:"Intermediate"}),e.jsx(r,{variant:"outline",categoryTone:"amber",children:"Processing medium"}),e.jsx(r,{variant:"secondary",size:"small","aria-label":"Processing medium",children:"M"})]})},i={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-badge-story-row",children:R.map(([a,n])=>e.jsx(w,{tone:a,className:"pf-badge-story-swatch",children:n},a))})},p={args:{variant:"secondary",children:"Oat cracker"},render:({children:a,...n})=>e.jsxs(r,{...n,children:[e.jsx(T,{size:"extra-small",children:e.jsx(I,{})}),a]})};function v({children:a,removeIntent:n,removeDisabled:y,...h}){const[B,x]=S.useState(!1);return B?e.jsx("output",{children:"Removed"}):e.jsxs(r,{...h,children:[a,h.layout==="action"&&e.jsx(j,{"aria-label":`Remove ${String(a)}`,intent:n,disabled:y,onClick:()=>x(!0)})]})}c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Only the X changes intent. Removing a draft is local, while removing a saved value persists immediately.",...s.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "AI status",
  args: {
    variant: "ai",
    children: "Coming soon"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    size: "small",
    children: "V-200"
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "count",
    children: "2 selected"
  }
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Target specification chips",
  render: () => <div className="pf-badge-story-row">
      <Badge variant="success">Oats</Badge>
      <Badge variant="danger-soft">Gluten</Badge>
      <Badge variant="warning">Peanuts</Badge>
      <Badge variant="information">Vegan</Badge>
      <Badge variant="categorical-violet">Halal</Badge>
      <Badge variant="secondary">Oven</Badge>
    </div>
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-badge-story-row">
      {variants.map(variant => <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>)}
    </div>
}`,...u.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
      <Badge variant="success">Final</Badge>
      <Badge variant="outline" categoryTone="amber">
        Byproduct
      </Badge>
      <Badge variant="outline" categoryTone="emerald">
        Intermediate
      </Badge>
      <Badge variant="outline" categoryTone="amber">
        Processing medium
      </Badge>
      <Badge variant="secondary" size="small" aria-label="Processing medium">
        M
      </Badge>
    </div>
}`,...o.parameters?.docs?.source},description:{story:"Final uses a soft status fill. Outlines identify the remaining categories.",...o.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source},description:{story:"Use the same family names and tones for graph nodes and their legend.",...i.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const U=["Playground","RemovalIntents","AiStatus","SmallMetadata","SelectionCount","TargetSpecification","Variants","CategoryTones","ProcessLabels","CategorySwatches","WithIcon"];export{d as AiStatus,i as CategorySwatches,t as CategoryTones,c as Playground,o as ProcessLabels,s as RemovalIntents,m as SelectionCount,l as SmallMetadata,g as TargetSpecification,u as Variants,p as WithIcon,U as __namedExportsOrder,M as default};
