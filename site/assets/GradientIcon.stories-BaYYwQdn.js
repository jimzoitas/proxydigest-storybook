import{j as a}from"./iframe-BvKG2hmr.js";/* empty css                      */import{G as t}from"./GradientIcon-CjjwGptF.js";import{S as n}from"./sparkles-DEVmYoX0.js";import{F as d}from"./flask-conical-B5jxRq02.js";import{P as c}from"./package-BWgP-Bhk.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-7gZeaaV_.js";const i={Sparkles:n,Package:c,FlaskConical:d},m=["agentic","purple","amber","blue","rose"],b={title:"Components/Feedback/Gradient icon",component:t,tags:["autodocs"],parameters:{docs:{description:{component:"Existing feature-highlight icon tile. The actual API is icon (a Lucide component), gradient (five schemes), size (xs/sm/md/lg/xl; xs is the 24px chat avatar), and className. The Icon control maps a serializable name to the real icon prop. This decorative tile is not an action or status by itself; accompany it with a text label and put any interaction on a real button or link."}},controls:{include:["iconName","gradient","size"]}},args:{icon:n,iconName:"Sparkles",gradient:"agentic",size:"md"},argTypes:{iconName:{name:"Icon",control:"select",options:Object.keys(i)},icon:{control:!1},gradient:{control:"select",options:m},size:{control:"inline-radio",options:["xs","sm","md","lg","xl"]}},render:({iconName:s,...p})=>a.jsx(t,{...p,icon:i[s]})},e={},o={render:()=>a.jsx("div",{className:"pf-story-gradient-icon-variants",children:m.map(s=>a.jsxs("div",{className:"pf-story-compact-stack",children:[a.jsx(t,{icon:n,gradient:s}),a.jsx("p",{className:"pf-story-body",children:s})]},s))})},r={render:()=>a.jsx("div",{className:"pf-story-gradient-icon-comparison",children:["xs","sm","md","lg","xl"].map(s=>a.jsxs("div",{className:"pf-story-compact-stack",children:[a.jsx(t,{icon:c,size:s}),a.jsx("p",{className:"pf-story-body",children:s})]},s))})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};const j=["Playground","AllGradients","AllSizes"];export{o as AllGradients,r as AllSizes,e as Playground,j as __namedExportsOrder,b as default};
