import{j as e,r as m}from"./iframe-zfeMCeQO.js";import{I as s}from"./icon-B6ymvA8S.js";import{U as c,a as p,b as g}from"./user-star-D6lmozfd.js";import{S as u}from"./sparkles-DemRNPAj.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-LTe-CWuo.js";const l=["extra-small","small","medium","large"],d=["default","muted","danger","success","warning","ai","admin","editor","viewer"],S={title:"Design System Package/Icon",component:s,parameters:{controls:{include:["size","tone","label"]}},args:{size:"medium",label:"Editor",children:e.jsx(c,{})},argTypes:{size:{control:"inline-radio",options:l},tone:{control:"select",options:[void 0,...d]},label:{control:"text"}}},o={},n={render:r=>e.jsx("div",{className:"pf-icon-story-grid",children:[void 0,...d].map(i=>e.jsx("div",{className:"pf-icon-story-row",children:l.map(t=>m.createElement(s,{...r,key:t,size:t,tone:i}))},i??"inherit"))})},a={render:r=>e.jsxs("div",{className:"pf-icon-story-row",children:[e.jsx(s,{...r,label:"Recalculating",tone:"ai",children:e.jsx(u,{})}),e.jsx(s,{...r,label:"Viewer",tone:"viewer",children:e.jsx(p,{})}),e.jsx(s,{...r,label:"Editor",tone:"editor",children:e.jsx(c,{})}),e.jsx(s,{...r,label:"Access manager",tone:"admin",children:e.jsx(g,{})})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-icon-story-grid">
      {[undefined, ...tones].map(tone => <div key={tone ?? "inherit"} className="pf-icon-story-row">
          {sizes.map(size => <Icon {...args} key={size} size={size} tone={tone} />)}
        </div>)}
    </div>
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};const w=["Playground","SizesAndTones","Glyphs"];export{a as Glyphs,o as Playground,n as SizesAndTones,w as __namedExportsOrder,S as default};
