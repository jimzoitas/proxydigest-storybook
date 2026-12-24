import{j as e,r as p}from"./iframe-DHcDB0YW.js";import{I as o}from"./icon-Cf1xHhe3.js";import{U as l,a as g,b as u}from"./user-star-C9ErsqaA.js";import{W as x}from"./wind--zR9QD4Z.js";import{S as f}from"./sparkles-CHbjFVQx.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-BasMycqt.js";const d=["extra-small","small","medium","large","extra-large"],m=["default","muted","danger","success","information","warning","amber","slate","violet","purple","ai","admin","editor","viewer"],z={title:"Design System Package/Icon",component:o,parameters:{controls:{include:["size","tone","label"]}},args:{size:"medium",label:"Editor",children:e.jsx(l,{})},argTypes:{size:{control:"inline-radio",options:d},tone:{control:"select",options:[void 0,...m]},label:{control:"text"}}},n={},a={render:r=>e.jsx("div",{className:"pf-icon-story-grid",children:[void 0,...m].map(i=>e.jsx("div",{className:"pf-icon-story-row",children:d.map(c=>p.createElement(o,{...r,key:c,size:c,tone:i}))},i??"inherit"))})},s={args:{tone:"information",label:"Evaporation",children:e.jsx(x,{})}},t={render:r=>e.jsxs("div",{className:"pf-icon-story-row",children:[e.jsx(o,{...r,label:"Recalculating",tone:"ai",children:e.jsx(f,{})}),e.jsx(o,{...r,label:"Viewer",tone:"viewer",children:e.jsx(g,{})}),e.jsx(o,{...r,label:"Editor",tone:"editor",children:e.jsx(l,{})}),e.jsx(o,{...r,label:"Access manager",tone:"admin",children:e.jsx(u,{})})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-icon-story-grid">
      {[undefined, ...tones].map(tone => <div key={tone ?? "inherit"} className="pf-icon-story-row">
          {sizes.map(size => <Icon {...args} key={size} size={size} tone={tone} />)}
        </div>)}
    </div>
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "information",
    label: "Evaporation",
    children: <Wind />
  }
}`,...s.parameters?.docs?.source},description:{story:"Information describes a material property independently of the process category.",...s.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-icon-story-row">
      <Icon {...args} label="Recalculating" tone="ai">
        <Sparkles />
      </Icon>
      <Icon {...args} label="Viewer" tone="viewer">
        <UserLock />
      </Icon>
      <Icon {...args} label="Editor" tone="editor">
        <UserPen />
      </Icon>
      <Icon {...args} label="Access manager" tone="admin">
        <UserStar />
      </Icon>
    </div>
}`,...t.parameters?.docs?.source}}};const k=["Playground","SizesAndTones","Evaporation","Glyphs"];export{s as Evaporation,t as Glyphs,n as Playground,a as SizesAndTones,k as __namedExportsOrder,z as default};
