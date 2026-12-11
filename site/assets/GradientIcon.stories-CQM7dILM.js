import{j as s}from"./iframe-zfeMCeQO.js";/* empty css                      */import{G as i}from"./GradientIcon-DUDXlBLd.js";import{S as t}from"./sparkles-DemRNPAj.js";import{F as d}from"./flask-conical-CypM2Ipy.js";import{P as l}from"./package-BFWBXPgw.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-LTe-CWuo.js";const c={Sparkles:t,Package:l,FlaskConical:d},p=["agentic","purple","amber","blue","rose"],j={title:"Components/Feedback/Gradient icon",component:i,tags:["autodocs"],parameters:{docs:{description:{component:"Existing feature-highlight icon tile. The actual API is icon (a Lucide component), gradient (five schemes), size (xs/sm/md/lg/xl), shape (tile/circle), and className. The Icon control maps a serializable name to the real icon prop. This decorative tile is not an action or status by itself; accompany it with a text label and put any interaction on a real button or link."}},controls:{include:["iconName","gradient","size","shape"]}},args:{icon:t,iconName:"Sparkles",gradient:"agentic",size:"md",shape:"tile"},argTypes:{iconName:{name:"Icon",control:"select",options:Object.keys(c)},icon:{control:!1},gradient:{control:"select",options:p},shape:{control:"inline-radio",options:["tile","circle"]},size:{control:"inline-radio",options:["xs","sm","md","lg","xl"]}},render:({iconName:e,...m})=>s.jsx(i,{...m,icon:c[e]})},a={},o={args:{size:"lg",shape:"circle"}},r={render:()=>s.jsx("div",{className:"pf-story-gradient-icon-variants",children:p.map(e=>s.jsxs("div",{className:"pf-story-compact-stack",children:[s.jsx(i,{icon:t,gradient:e}),s.jsx("p",{className:"pf-story-body",children:e})]},e))})},n={render:()=>s.jsx("div",{className:"pf-story-gradient-icon-comparison",children:["xs","sm","md","lg","xl"].map(e=>s.jsxs("div",{className:"pf-story-compact-stack",children:[s.jsx(i,{icon:l,size:e}),s.jsx("p",{className:"pf-story-body",children:e})]},e))})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    size: "lg",
    shape: "circle"
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-story-gradient-icon-variants">
      {variants.map(gradient => <div key={gradient} className="pf-story-compact-stack">
          <GradientIcon icon={Sparkles} gradient={gradient} />
          <p className="pf-story-body">{gradient}</p>
        </div>)}
    </div>
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-story-gradient-icon-comparison">
      {(["xs", "sm", "md", "lg", "xl"] as const).map(size => <div key={size} className="pf-story-compact-stack">
          <GradientIcon icon={Package} size={size} />
          <p className="pf-story-body">{size}</p>
        </div>)}
    </div>
}`,...n.parameters?.docs?.source}}};const z=["Playground","WelcomeHero","AllGradients","AllSizes"];export{r as AllGradients,n as AllSizes,a as Playground,o as WelcomeHero,z as __namedExportsOrder,j as default};
