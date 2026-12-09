import{j as e,r as m}from"./iframe-CfKBnCUd.js";import{I as s}from"./icon-DHZX7Dmb.js";import{U as c,a as p,b as g}from"./user-star-luYI0-l1.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-CshIKdXh.js";const d=["extra-small","small","medium","large"],l=["default","muted","danger","success","warning","admin","editor","viewer"],b={title:"Design System Package/Icon",component:s,parameters:{controls:{include:["size","tone","label"]}},args:{size:"medium",label:"Editor",children:e.jsx(c,{})},argTypes:{size:{control:"inline-radio",options:d},tone:{control:"select",options:[void 0,...l]},label:{control:"text"}}},o={},n={render:r=>e.jsx("div",{className:"pf-icon-story-grid",children:[void 0,...l].map(t=>e.jsx("div",{className:"pf-icon-story-row",children:d.map(i=>m.createElement(s,{...r,key:i,size:i,tone:t}))},t??"inherit"))})},a={render:r=>e.jsxs("div",{className:"pf-icon-story-row",children:[e.jsx(s,{...r,label:"Viewer",tone:"viewer",children:e.jsx(p,{})}),e.jsx(s,{...r,label:"Editor",tone:"editor",children:e.jsx(c,{})}),e.jsx(s,{...r,label:"Access manager",tone:"admin",children:e.jsx(g,{})})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-icon-story-grid">
      {[undefined, ...tones].map(tone => <div key={tone ?? "inherit"} className="pf-icon-story-row">
          {sizes.map(size => <Icon {...args} key={size} size={size} tone={tone} />)}
        </div>)}
    </div>
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-icon-story-row">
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
}`,...a.parameters?.docs?.source}}};const w=["Playground","SizesAndTones","Glyphs"];export{a as Glyphs,o as Playground,n as SizesAndTones,w as __namedExportsOrder,b as default};
