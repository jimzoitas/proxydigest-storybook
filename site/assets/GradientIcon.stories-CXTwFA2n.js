import{j as s,aT as m}from"./iframe-Dl1lDpzy.js";/* empty css                      */import{G as n}from"./GradientIcon-B3RLh_4a.js";import{S as t}from"./sparkles-CxIusHsX.js";import{P as c}from"./package-CH8wAKRs.js";import"./preload-helper-PPVm8Dsz.js";const i={Sparkles:t,Package:c,FlaskConical:m},d=["agentic","purple","amber","blue","rose"],v={title:"Components/Feedback/Gradient icon",component:n,tags:["autodocs"],parameters:{docs:{description:{component:"Existing feature-highlight icon tile. The actual API is icon (a Lucide component), gradient (five schemes), size (xs/sm/md/lg/xl; xs is the 24px chat avatar), and className. The Icon control maps a serializable name to the real icon prop. This decorative tile is not an action or status by itself; accompany it with a text label and put any interaction on a real button or link."}},controls:{include:["iconName","gradient","size"]}},args:{icon:t,iconName:"Sparkles",gradient:"agentic",size:"md"},argTypes:{iconName:{name:"Icon",control:"select",options:Object.keys(i)},icon:{control:!1},gradient:{control:"select",options:d},size:{control:"inline-radio",options:["xs","sm","md","lg","xl"]}},render:({iconName:a,...l})=>s.jsx(n,{...l,icon:i[a]})},e={},o={render:()=>s.jsx("div",{className:"pf-story-gradient-icon-variants",children:d.map(a=>s.jsxs("div",{className:"pf-story-compact-stack",children:[s.jsx(n,{icon:t,gradient:a}),s.jsx("p",{className:"pf-story-body",children:a})]},a))})},r={render:()=>s.jsx("div",{className:"pf-story-gradient-icon-comparison",children:["xs","sm","md","lg","xl"].map(a=>s.jsxs("div",{className:"pf-story-compact-stack",children:[s.jsx(n,{icon:c,size:a}),s.jsx("p",{className:"pf-story-body",children:a})]},a))})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-story-gradient-icon-variants">
      {variants.map(gradient => <div key={gradient} className="pf-story-compact-stack">
          <GradientIcon icon={Sparkles} gradient={gradient} />
          <p className="pf-story-body">{gradient}</p>
        </div>)}
    </div>
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-story-gradient-icon-comparison">
      {(["xs", "sm", "md", "lg", "xl"] as const).map(size => <div key={size} className="pf-story-compact-stack">
          <GradientIcon icon={Package} size={size} />
          <p className="pf-story-body">{size}</p>
        </div>)}
    </div>
}`,...r.parameters?.docs?.source}}};const h=["Playground","AllGradients","AllSizes"];export{o as AllGradients,r as AllSizes,e as Playground,h as __namedExportsOrder,v as default};
