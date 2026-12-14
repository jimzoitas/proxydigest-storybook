import{j as a}from"./iframe-DjqVkIGm.js";import{A as e,a as s,b as p,c as A}from"./avatar-CI9MyDhB.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AvatarFallback-BBQF-Uo3.js";import"./useRenderElement-U_wjagRk.js";import"./useIsoLayoutEffect-DeabOPtx.js";import"./useOpenChangeComplete-HnBiRmoV.js";import"./index-DZECthBy.js";import"./index-Dwiwsi9P.js";import"./useAnimationFrame-BpTrMx31.js";import"./useOnMount-DHidAWzD.js";import"./useTransitionStatus-CrKzSSHL.js";import"./useTimeout-B4wAF9xm.js";import"./formatErrorMessage-ChoxhDD1.js";const d=["creator","admin","editor","viewer","default","inverse"],v={creator:"AL",admin:"GH",editor:"WW",viewer:"MR",default:"TS",inverse:"JR"},L={title:"Design System Package/Avatar",component:e,parameters:{controls:{include:["tone","children"]}},args:{children:"AL"},argTypes:{tone:{control:"select",options:[void 0,...d]},children:{control:"text"}},render:r=>a.jsx(s,{children:a.jsx(e,{...r})})},o={},n={render:r=>a.jsx("div",{className:"pf-avatar-story-row",children:[void 0,...d].map(t=>a.jsx(s,{children:a.jsx(e,{...r,tone:t})},t??"neutral"))})},l={render:()=>a.jsxs("div",{className:"pf-avatar-story-row",children:[a.jsx(s,{size:"xsmall",children:a.jsx(e,{tone:"inverse",children:"WW"})}),a.jsx(s,{size:"small",children:a.jsx(e,{tone:"editor",children:"WW"})}),a.jsx(s,{size:"medium",children:a.jsx(e,{tone:"editor",children:"WW"})})]})},i={render:()=>a.jsx("div",{className:"pf-avatar-story-stack",children:["xsmall","small","medium"].map(r=>a.jsxs("div",{className:"pf-avatar-story-row",children:[d.map(t=>a.jsx(s,{size:r,children:a.jsx(e,{tone:t,children:v[t]})},t)),["WW","MM","IJ","L"].map(t=>a.jsx(s,{size:r,children:a.jsx(e,{children:t})},t))]},r))})},c={render:()=>a.jsx(p,{"aria-label":"Recipe members",children:d.map(r=>a.jsx(s,{children:a.jsx(e,{tone:r,children:v[r]})},r))})},m={render:()=>a.jsx("div",{className:"pf-avatar-story-row",children:["xsmall","small","medium"].map(r=>a.jsxs(p,{"aria-label":`${r} project team`,children:[a.jsx(s,{size:r,children:a.jsx(e,{tone:"creator",children:"AL"})}),a.jsx(s,{size:r,children:a.jsx(e,{tone:"editor",children:"WW"})}),a.jsx(A,{count:12,size:r,label:"12 more members"})]},r))})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-avatar-story-row">
      {[undefined, ...tones].map(tone => <Avatar key={tone ?? "neutral"}>
          <AvatarFallback {...args} tone={tone} />
        </Avatar>)}
    </div>
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-avatar-story-row">
      <Avatar size="xsmall">
        <AvatarFallback tone="inverse">WW</AvatarFallback>
      </Avatar>
      <Avatar size="small">
        <AvatarFallback tone="editor">WW</AvatarFallback>
      </Avatar>
      <Avatar size="medium">
        <AvatarFallback tone="editor">WW</AvatarFallback>
      </Avatar>
    </div>
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-avatar-story-stack">
      {(["xsmall", "small", "medium"] as const).map(size => <div className="pf-avatar-story-row" key={size}>
          {tones.map(tone => <Avatar size={size} key={tone}>
              <AvatarFallback tone={tone}>{initials[tone]}</AvatarFallback>
            </Avatar>)}
          {["WW", "MM", "IJ", "L"].map(text => <Avatar size={size} key={text}>
              <AvatarFallback>{text}</AvatarFallback>
            </Avatar>)}
        </div>)}
    </div>
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <AvatarGroup aria-label="Recipe members">
      {tones.map(tone => <Avatar key={tone}>
          <AvatarFallback tone={tone}>{initials[tone]}</AvatarFallback>
        </Avatar>)}
    </AvatarGroup>
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-avatar-story-row">
      {(["xsmall", "small", "medium"] as const).map(size => <AvatarGroup aria-label={\`\${size} project team\`} key={size}>
          <Avatar size={size}>
            <AvatarFallback tone="creator">AL</AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarFallback tone="editor">WW</AvatarFallback>
          </Avatar>
          <AvatarGroupOverflow count={12} size={size} label="12 more members" />
        </AvatarGroup>)}
    </div>
}`,...m.parameters?.docs?.source}}};const M=["Playground","Tones","Sizes","Initials","Group","GroupOverflow"];export{c as Group,m as GroupOverflow,i as Initials,o as Playground,l as Sizes,n as Tones,M as __namedExportsOrder,L as default};
