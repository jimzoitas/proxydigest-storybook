import{j as e,r as x}from"./iframe-BEV99J4v.js";import{B as r,a as w}from"./badge-tvnBdITt.js";import{C}from"./badge.stories-CwbctjrK.js";import{I as T}from"./icon-CMTdwqv3.js";import{L as I}from"./layers-CdkKBlsQ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-m3_QrNao.js";import"./createLucideIcon-QzCWdexp.js";import"./useRender-DFqHCebk.js";import"./useRenderElement-Be_yXVG8.js";const B=["default","secondary","count","destructive","danger-soft","categorical-violet","outline","reverse","information","warning","success","ai","creator","admin","editor","viewer"],S=[["slate","Solid"],["blue","Liquid"],["purple","Semi-solid"],["sky","Gas"]],N=[["orange","Thermal"],["sky","Cooling"],["violet","Size"],["cyan","Mixing"],["amber","Texture"],["fuchsia","Coating"],["pink","Filling"],["lime","Biochemical"],["teal","Separation"],["slate","Other"]],H={title:"Design System Package/Badge",component:r,parameters:{controls:{include:["variant","categoryTone","size","layout","children"]}},args:{variant:"default",size:"default",layout:"label",children:"Draft"},argTypes:{variant:{control:"select",options:B,description:"Use danger-soft for exclusions, categorical-violet for metadata such as religious compliance, and secondary for recipe references. AI uses the theme's gradient for quick-action status labels."},categoryTone:{if:{arg:"variant",eq:"outline"},control:"select",options:[void 0,...S.map(([a])=>a),"amber","emerald"],description:"Colours an outline badge's text and border. Omit for a neutral label."},size:{control:"inline-radio",options:["default","small"]},layout:{control:"inline-radio",options:["label","action"]},children:{control:"text"}},render:a=>e.jsx(f,{...a},`${a.variant}-${a.categoryTone}-${a.size}-${a.layout}-${String(a.children)}`)},m={},i={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(f,{variant:"secondary",layout:"action",children:"Draft"}),e.jsx(f,{variant:"secondary",layout:"action",removeIntent:"destructive",children:"Saved"}),e.jsx(f,{variant:"secondary",layout:"action",removeIntent:"destructive",removeDisabled:!0,children:"Read only"})]})},u={name:"AI status",args:{variant:"ai",children:"Coming soon"}},p={args:{variant:"secondary",size:"small",children:"V-200"}},g={args:{variant:"count",children:"2 selected"}},v={name:"Target specification chips",render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(r,{variant:"success",children:"Oats"}),e.jsx(r,{variant:"danger-soft",children:"Gluten"}),e.jsx(r,{variant:"warning",children:"Peanuts"}),e.jsx(r,{variant:"information",children:"Vegan"}),e.jsx(r,{variant:"categorical-violet",children:"Halal"}),e.jsx(r,{variant:"secondary",children:"Oven"})]})},y={render:a=>e.jsx("div",{className:"pf-badge-story-row",children:B.map(n=>e.jsx(r,{...a,variant:n,children:n},n))})},c={parameters:{controls:{include:["size"]}},render:({size:a})=>e.jsxs("div",{className:"pf-badge-story-row",children:[S.map(([n,t])=>e.jsx(r,{size:a,variant:"outline",categoryTone:n,children:t},n)),e.jsx(r,{size:a,variant:"outline",children:"Unknown"})]})},d={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(r,{variant:"success",children:"Final"}),e.jsx(r,{variant:"outline",categoryTone:"amber",children:"Byproduct"}),e.jsx(r,{variant:"outline",categoryTone:"emerald",children:"Intermediate"}),e.jsx(r,{variant:"outline",categoryTone:"amber",children:"Processing medium"}),e.jsx(r,{variant:"secondary",size:"small","aria-label":"Processing medium",children:"M"})]})},l={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-badge-story-row",children:N.map(([a,n])=>e.jsx(C,{tone:a,className:"pf-badge-story-swatch",children:n},a))})},h={args:{variant:"secondary",children:"Oat cracker"},render:({children:a,...n})=>e.jsxs(r,{...n,children:[e.jsx(T,{size:"extra-small",children:e.jsx(I,{})}),a]})};function f({children:a,removeIntent:n,removeDisabled:t,...s}){const[o,j]=x.useState(!1);return o?e.jsx("output",{children:"Removed"}):e.jsxs(r,{...s,children:[a,s.layout==="action"&&e.jsx(w,{"aria-label":`Remove ${String(a)}`,intent:n,disabled:t,onClick:()=>j(!0)})]})}const b={render:function(){const[n,t]=x.useState(0);return e.jsx("nav",{"aria-label":"Processing steps",children:["Blend dry ingredients","Heat","Cool"].map((s,o)=>e.jsx(r,{truncate:!0,variant:n===o?"default":"outline",render:e.jsx("button",{type:"button","aria-current":n===o?"step":void 0}),onClick:()=>t(o),children:s},s))})}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source},description:{story:"Only the X changes intent. Removing a draft is local, while removing a saved value persists immediately.",...i.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "AI status",
  args: {
    variant: "ai",
    children: "Coming soon"
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    size: "small",
    children: "V-200"
  }
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "count",
    children: "2 selected"
  }
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Target specification chips",
  render: () => <div className="pf-badge-story-row">
      <Badge variant="success">Oats</Badge>
      <Badge variant="danger-soft">Gluten</Badge>
      <Badge variant="warning">Peanuts</Badge>
      <Badge variant="information">Vegan</Badge>
      <Badge variant="categorical-violet">Halal</Badge>
      <Badge variant="secondary">Oven</Badge>
    </div>
}`,...v.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-badge-story-row">
      {variants.map(variant => <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>)}
    </div>
}`,...y.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source},description:{story:"A written state accompanies each colour. An unknown state uses the neutral outline.",...c.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source},description:{story:"Final uses a soft status fill. Outlines identify the remaining categories.",...d.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source},description:{story:"Use the same family names and tones for graph nodes and their legend.",...l.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function StepNavigation() {
    const [current, setCurrent] = useState(0);
    return <nav aria-label="Processing steps">
        {["Blend dry ingredients", "Heat", "Cool"].map((label, index) => <Badge key={label} truncate variant={current === index ? "default" : "outline"} render={<button type="button" aria-current={current === index ? "step" : undefined} />} onClick={() => setCurrent(index)}>
            {label}
          </Badge>)}
      </nav>;
  }
}`,...b.parameters?.docs?.source}}};const U=["Playground","RemovalIntents","AiStatus","SmallMetadata","SelectionCount","TargetSpecification","Variants","CategoryTones","ProcessLabels","CategorySwatches","WithIcon","StepNavigation"];export{u as AiStatus,l as CategorySwatches,c as CategoryTones,m as Playground,d as ProcessLabels,i as RemovalIntents,g as SelectionCount,p as SmallMetadata,b as StepNavigation,v as TargetSpecification,y as Variants,h as WithIcon,U as __namedExportsOrder,H as default};
