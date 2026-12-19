import{j as e,r as x}from"./iframe-CF2z4Ws0.js";import{B as r,a as S}from"./badge-8VTu2_6d.js";import{C as R}from"./category-swatch-CK6bv88C.js";/* empty css                      */import{I as z}from"./icon-CvRLF7Q5.js";import{L as T}from"./layers-CIsOrtMo.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-D9X5Qe8c.js";import"./createLucideIcon-DYnutoXH.js";import"./useRender-BOSIaLtl.js";import"./useRenderElement-BVlZt_kw.js";const j=["default","secondary","count","destructive","danger-soft","categorical-violet","outline","reverse","information","warning","success","ai","creator","admin","editor","viewer"],w=[["slate","Solid"],["blue","Liquid"],["purple","Semi-solid"],["sky","Gas"]],I=[["orange","Thermal"],["sky","Cooling"],["violet","Size"],["cyan","Mixing"],["amber","Texture"],["fuchsia","Coating"],["pink","Filling"],["lime","Biochemical"],["teal","Separation"],["slate","Other"]],U={title:"Design System Package/Badge",component:r,parameters:{controls:{include:["variant","categoryTone","size","layout","children"]}},args:{variant:"default",size:"default",layout:"label",children:"Draft"},argTypes:{variant:{control:"select",options:j,description:"Use danger-soft for exclusions, categorical-violet for metadata such as religious compliance, and secondary for recipe references. AI uses the theme's gradient for quick-action status labels."},categoryTone:{if:{arg:"variant",eq:"outline"},control:"select",options:[void 0,...w.map(([a])=>a),"amber","emerald"],description:"Colours an outline badge's text and border. Omit for a neutral label."},size:{control:"inline-radio",options:["default","small","large"]},layout:{control:"inline-radio",options:["label","action"]},children:{control:"text"}},render:a=>e.jsx(B,{...a},`${a.variant}-${a.categoryTone}-${a.size}-${a.layout}-${String(a.children)}`)},m={},i={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(B,{variant:"secondary",layout:"action",children:"Draft"}),e.jsx(B,{variant:"secondary",layout:"action",removeIntent:"destructive",children:"Saved"}),e.jsx(B,{variant:"secondary",layout:"action",removeIntent:"destructive",removeDisabled:!0,children:"Read only"})]})},u={name:"AI status",args:{variant:"ai",children:"Coming soon"}},g={args:{variant:"secondary",size:"small",children:"V-200"}},p={args:{variant:"count",children:"2 selected"}},v={name:"Target specification chips",render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(r,{variant:"success",children:"Oats"}),e.jsx(r,{variant:"danger-soft",children:"Gluten"}),e.jsx(r,{variant:"warning",children:"Peanuts"}),e.jsx(r,{variant:"information",children:"Vegan"}),e.jsx(r,{variant:"categorical-violet",children:"Halal"}),e.jsx(r,{variant:"secondary",children:"Oven"})]})},y={render:a=>e.jsx("div",{className:"pf-badge-story-row",children:j.map(n=>e.jsx(r,{...a,variant:n,children:n},n))})},c={parameters:{controls:{include:["size"]}},render:({size:a})=>e.jsxs("div",{className:"pf-badge-story-row",children:[w.map(([n,t])=>e.jsx(r,{size:a,variant:"outline",categoryTone:n,children:t},n)),e.jsx(r,{size:a,variant:"outline",children:"Unknown"})]})},d={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(r,{variant:"success",children:"Final"}),e.jsx(r,{variant:"outline",categoryTone:"amber",children:"Byproduct"}),e.jsx(r,{variant:"outline",categoryTone:"emerald",children:"Intermediate"}),e.jsx(r,{variant:"outline",categoryTone:"amber",children:"Processing medium"}),e.jsx(r,{variant:"secondary",size:"small","aria-label":"Processing medium",children:"M"})]})},l={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-badge-story-row",children:I.map(([a,n])=>e.jsx(R,{tone:a,size:"chip",children:n},a))})},h={args:{variant:"secondary",children:"Oat cracker"},render:({children:a,...n})=>e.jsxs(r,{...n,children:[e.jsx(z,{size:"extra-small",children:e.jsx(T,{})}),a]})};function B({children:a,removeIntent:n,removeDisabled:t,...s}){const[o,C]=x.useState(!1);return o?e.jsx("output",{children:"Removed"}):e.jsxs(r,{...s,children:[a,s.layout==="action"&&e.jsx(S,{"aria-label":`Remove ${String(a)}`,intent:n,disabled:t,onClick:()=>C(!0)})]})}const b={render:function(){const[n,t]=x.useState(0);return e.jsx("nav",{"aria-label":"Processing steps",children:["Blend dry ingredients","Heat","Cool"].map((s,o)=>e.jsx(r,{truncate:!0,variant:n===o?"default":"outline",render:e.jsx("button",{type:"button","aria-current":n===o?"step":void 0}),onClick:()=>t(o),children:s},s))})}},f={render:()=>e.jsxs(r,{size:"large",layout:"action",children:["Editor",e.jsx(S,{"aria-label":"Remove Editor"})]})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    size: "small",
    children: "V-200"
  }
}`,...g.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "count",
    children: "2 selected"
  }
}`,...p.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
      {processFamilies.map(([tone, label]) => <CategorySwatch key={tone} tone={tone} size="chip">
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
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Badge size="large" layout="action">
      Editor
      <BadgeRemove aria-label="Remove Editor" />
    </Badge>
}`,...f.parameters?.docs?.source}}};const q=["Playground","RemovalIntents","AiStatus","SmallMetadata","SelectionCount","TargetSpecification","Variants","CategoryTones","ProcessLabels","CategorySwatches","WithIcon","StepNavigation","LargeRole"];export{u as AiStatus,l as CategorySwatches,c as CategoryTones,f as LargeRole,m as Playground,d as ProcessLabels,i as RemovalIntents,p as SelectionCount,g as SmallMetadata,b as StepNavigation,v as TargetSpecification,y as Variants,h as WithIcon,q as __namedExportsOrder,U as default};
