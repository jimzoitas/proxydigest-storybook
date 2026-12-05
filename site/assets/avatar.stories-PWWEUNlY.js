import{j as e}from"./iframe-DzJC_pz5.js";import{c}from"./cn-M6QGW1UD.js";import{A as h,a as b}from"./AvatarFallback-BbfVb5YV.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useRenderElement-DI-VUEeH.js";import"./useTimeout-jQ2bNSMx.js";import"./useOnMount-BSItqQ9r.js";import"./formatErrorMessage-ChoxhDD1.js";function s({className:a,size:r="medium",...o}){return e.jsx(b,{className:c("pf-avatar",a),"data-size":r,...o})}function t({className:a,tone:r,...o}){return e.jsx(h,{className:c("pf-avatar-fallback",a),"data-tone":r,...o})}function u({className:a,...r}){return e.jsx("div",{role:"group",className:c("pf-avatar-group",a),...r})}function v({count:a,label:r,size:o="medium",className:f,...A}){return!Number.isSafeInteger(a)||a<=0?null:e.jsxs("span",{...A,role:"img","aria-label":r,className:c("pf-avatar","pf-avatar-group-overflow",f),"data-size":o,children:["+",a]})}s.__docgenInfo={description:"A round user image. The image shows once loaded; the fallback until then or if it fails.",methods:[],displayName:"Avatar",props:{className:{required:!1,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:'"small" | "medium"',elements:[{name:"literal",value:'"small"'},{name:"literal",value:'"medium"'}]},description:"`small` is 32px, `medium` 40px.",defaultValue:{value:'"medium"',computed:!1}}}};t.__docgenInfo={description:"",methods:[],displayName:"AvatarFallback",props:{className:{required:!1,tsType:{name:"string"},description:""},tone:{required:!1,tsType:{name:"union",raw:'"creator" | "admin" | "editor" | "viewer" | "default"',elements:[{name:"literal",value:'"creator"'},{name:"literal",value:'"admin"'},{name:"literal",value:'"editor"'},{name:"literal",value:'"viewer"'},{name:"literal",value:'"default"'}]},description:"Member-role colour; `default` is a role without its own colour.\nLeave it out for the neutral fallback."}}};u.__docgenInfo={description:"Overlaps a row of avatars. Give it an `aria-label` that says whose they are.",methods:[],displayName:"AvatarGroup"};v.__docgenInfo={description:"Place after the visible avatars. A zero or invalid count renders nothing.",methods:[],displayName:"AvatarGroupOverflow",props:{count:{required:!0,tsType:{name:"number"},description:"Number of items hidden by the host's display limit."},label:{required:!0,tsType:{name:"string"},description:'Localized description of the hidden count, e.g. "3 more members".'},size:{required:!1,tsType:{name:"union",raw:'"small" | "medium"',elements:[{name:"literal",value:'"small"'},{name:"literal",value:'"medium"'}]},description:"",defaultValue:{value:'"medium"',computed:!1}}}};const p=["creator","admin","editor","viewer","default"],x={creator:"AL",admin:"GH",editor:"WW",viewer:"MR",default:"TS"},W={title:"Design System Package/Avatar",component:t,parameters:{controls:{include:["tone","children"]}},args:{children:"AL"},argTypes:{tone:{control:"select",options:[void 0,...p]},children:{control:"text"}},render:a=>e.jsx(s,{children:e.jsx(t,{...a})})},n={},i={render:a=>e.jsx("div",{className:"pf-avatar-story-row",children:[void 0,...p].map(r=>e.jsx(s,{children:e.jsx(t,{...a,tone:r})},r??"neutral"))})},l={render:()=>e.jsxs("div",{className:"pf-avatar-story-row",children:[e.jsx(s,{size:"small",children:e.jsx(t,{tone:"editor",children:"WW"})}),e.jsx(s,{size:"medium",children:e.jsx(t,{tone:"editor",children:"WW"})})]})},m={render:()=>e.jsx(u,{"aria-label":"Recipe members",children:p.map(a=>e.jsx(s,{children:e.jsx(t,{tone:a,children:x[a]})},a))})},d={render:()=>e.jsx("div",{className:"pf-avatar-story-row",children:["small","medium"].map(a=>e.jsxs(u,{"aria-label":`${a} project team`,children:[e.jsx(s,{size:a,children:e.jsx(t,{tone:"creator",children:"AL"})}),e.jsx(s,{size:a,children:e.jsx(t,{tone:"editor",children:"WW"})}),e.jsx(v,{count:12,size:a,label:"12 more members"})]},a))})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-avatar-story-row">
      {[undefined, ...tones].map(tone => <Avatar key={tone ?? "neutral"}>
          <AvatarFallback {...args} tone={tone} />
        </Avatar>)}
    </div>
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-avatar-story-row">
      <Avatar size="small">
        <AvatarFallback tone="editor">WW</AvatarFallback>
      </Avatar>
      <Avatar size="medium">
        <AvatarFallback tone="editor">WW</AvatarFallback>
      </Avatar>
    </div>
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <AvatarGroup aria-label="Recipe members">
      {tones.map(tone => <Avatar key={tone}>
          <AvatarFallback tone={tone}>{initials[tone]}</AvatarFallback>
        </Avatar>)}
    </AvatarGroup>
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const T=["Playground","Tones","Sizes","Group","GroupOverflow"];export{m as Group,d as GroupOverflow,n as Playground,l as Sizes,i as Tones,T as __namedExportsOrder,W as default};
