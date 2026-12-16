import{j as a}from"./iframe-DB1jACKI.js";import{a as e,A as s,b as p,c as u}from"./avatar-DMW_SeWx.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AvatarFallback-CLk5XHHX.js";import"./useRenderElement-DV94N1za.js";import"./useIsoLayoutEffect-BIdXnrGE.js";import"./useOpenChangeComplete-DBrFdafb.js";import"./index-CF6P66qM.js";import"./index-DLJds-SL.js";import"./useAnimationFrame-B6p2IlV2.js";import"./useOnMount-DIdLK7j7.js";import"./useTransitionStatus-6_pzLKnk.js";import"./useTimeout-DjbdSKQy.js";import"./formatErrorMessage-ChoxhDD1.js";const m=["creator","admin","editor","viewer","default","inverse"],v={creator:"AL",admin:"GH",editor:"WW",viewer:"MR",default:"TS",inverse:"JR"},L={title:"Design System Package/Avatar",component:e,parameters:{controls:{include:["tone","children"]}},args:{children:"AL"},argTypes:{tone:{control:"select",options:[void 0,...m]},children:{control:"text"}},render:r=>a.jsx(s,{children:a.jsx(e,{...r})})},o={},n={render:r=>a.jsx("div",{className:"pf-avatar-story-row",children:[void 0,...m].map(t=>a.jsx(s,{children:a.jsx(e,{...r,tone:t})},t??"neutral"))})},l={render:()=>a.jsxs("div",{className:"pf-avatar-story-row",children:[a.jsx(s,{size:"xsmall",children:a.jsx(e,{tone:"inverse",children:"WW"})}),a.jsx(s,{size:"small",children:a.jsx(e,{tone:"editor",children:"WW"})}),a.jsx(s,{size:"medium",children:a.jsx(e,{tone:"editor",children:"WW"})})]})},i={render:()=>a.jsx("div",{className:"pf-avatar-story-stack",children:["xsmall","small","medium"].map(r=>a.jsxs("div",{className:"pf-avatar-story-row",children:[m.map(t=>a.jsx(s,{size:r,children:a.jsx(e,{tone:t,children:v[t]})},t)),["WW","MM","IJ","L"].map(t=>a.jsx(s,{size:r,children:a.jsx(e,{children:t})},t))]},r))})},c={render:()=>a.jsx(p,{"aria-label":"Recipe members",children:m.map(r=>a.jsx(s,{children:a.jsx(e,{tone:r,children:v[r]})},r))})},d={parameters:{docs:{description:{story:"Each avatar and the overflow count use a 1px border inside the circle. The full border stays visible in a table cell that clips overflow."}}},render:()=>a.jsx("div",{className:"pf-avatar-story-row",children:["xsmall","small","medium"].map(r=>a.jsxs(p,{"aria-label":`${r} project team`,children:[a.jsx(s,{size:r,children:a.jsx(e,{tone:"creator",children:"AL"})}),a.jsx(s,{size:r,children:a.jsx(e,{tone:"editor",children:"WW"})}),a.jsx(u,{count:12,size:r,label:"12 more members"})]},r))})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Each avatar and the overflow count use a 1px border inside the circle. The full border stays visible in a table cell that clips overflow."
      }
    }
  },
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
}`,...d.parameters?.docs?.source}}};const T=["Playground","Tones","Sizes","Initials","Group","GroupOverflow"];export{c as Group,d as GroupOverflow,i as Initials,o as Playground,l as Sizes,n as Tones,T as __namedExportsOrder,L as default};
