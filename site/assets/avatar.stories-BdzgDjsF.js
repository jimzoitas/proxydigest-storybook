import{j as a}from"./iframe-BUDaFdQ9.js";import{A as e,a as t,b as p,c as u}from"./avatar-CunAjMHJ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AvatarFallback-BPK6dev2.js";import"./useRenderElement-Cjfvgsqw.js";import"./useTimeout-BvA7dCdn.js";import"./useOnMount-Ce7taJXD.js";import"./formatErrorMessage-ChoxhDD1.js";const m=["creator","admin","editor","viewer","default"],v={creator:"AL",admin:"GH",editor:"WW",viewer:"MR",default:"TS"},z={title:"Design System Package/Avatar",component:e,parameters:{controls:{include:["tone","children"]}},args:{children:"AL"},argTypes:{tone:{control:"select",options:[void 0,...m]},children:{control:"text"}},render:r=>a.jsx(t,{children:a.jsx(e,{...r})})},o={},n={render:r=>a.jsx("div",{className:"pf-avatar-story-row",children:[void 0,...m].map(s=>a.jsx(t,{children:a.jsx(e,{...r,tone:s})},s??"neutral"))})},i={render:()=>a.jsxs("div",{className:"pf-avatar-story-row",children:[a.jsx(t,{size:"small",children:a.jsx(e,{tone:"editor",children:"WW"})}),a.jsx(t,{size:"medium",children:a.jsx(e,{tone:"editor",children:"WW"})})]})},c={render:()=>a.jsx("div",{className:"pf-avatar-story-stack",children:["small","medium"].map(r=>a.jsxs("div",{className:"pf-avatar-story-row",children:[m.map(s=>a.jsx(t,{size:r,children:a.jsx(e,{tone:s,children:v[s]})},s)),["WW","MM","IJ","L"].map(s=>a.jsx(t,{size:r,children:a.jsx(e,{children:s})},s))]},r))})},l={render:()=>a.jsx(p,{"aria-label":"Recipe members",children:m.map(r=>a.jsx(t,{children:a.jsx(e,{tone:r,children:v[r]})},r))})},d={render:()=>a.jsx("div",{className:"pf-avatar-story-row",children:["small","medium"].map(r=>a.jsxs(p,{"aria-label":`${r} project team`,children:[a.jsx(t,{size:r,children:a.jsx(e,{tone:"creator",children:"AL"})}),a.jsx(t,{size:r,children:a.jsx(e,{tone:"editor",children:"WW"})}),a.jsx(u,{count:12,size:r,label:"12 more members"})]},r))})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-avatar-story-row">
      {[undefined, ...tones].map(tone => <Avatar key={tone ?? "neutral"}>
          <AvatarFallback {...args} tone={tone} />
        </Avatar>)}
    </div>
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-avatar-story-row">
      <Avatar size="small">
        <AvatarFallback tone="editor">WW</AvatarFallback>
      </Avatar>
      <Avatar size="medium">
        <AvatarFallback tone="editor">WW</AvatarFallback>
      </Avatar>
    </div>
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-avatar-story-stack">
      {(["small", "medium"] as const).map(size => <div className="pf-avatar-story-row" key={size}>
          {tones.map(tone => <Avatar size={size} key={tone}>
              <AvatarFallback tone={tone}>{initials[tone]}</AvatarFallback>
            </Avatar>)}
          {["WW", "MM", "IJ", "L"].map(text => <Avatar size={size} key={text}>
              <AvatarFallback>{text}</AvatarFallback>
            </Avatar>)}
        </div>)}
    </div>
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <AvatarGroup aria-label="Recipe members">
      {tones.map(tone => <Avatar key={tone}>
          <AvatarFallback tone={tone}>{initials[tone]}</AvatarFallback>
        </Avatar>)}
    </AvatarGroup>
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-avatar-story-row">
      {(["small", "medium"] as const).map(size => <AvatarGroup aria-label={\`\${size} project team\`} key={size}>
          <Avatar size={size}>
            <AvatarFallback tone="creator">AL</AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarFallback tone="editor">WW</AvatarFallback>
          </Avatar>
          <AvatarGroupOverflow count={12} size={size} label="12 more members" />
        </AvatarGroup>)}
    </div>
}`,...d.parameters?.docs?.source}}};const g=["Playground","Tones","Sizes","Initials","Group","GroupOverflow"];export{l as Group,d as GroupOverflow,c as Initials,o as Playground,i as Sizes,n as Tones,g as __namedExportsOrder,z as default};
