import{j as e}from"./iframe-BvKG2hmr.js";import{c as m}from"./cn-M6QGW1UD.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";function l({className:a,text:s,size:n="medium",...i}){return e.jsxs("span",{role:"status",className:m("pf-text-dots-loader",a),"data-size":n,...i,children:[e.jsx("span",{className:"pf-text-dots-loader__text",children:s}),e.jsxs("span",{"aria-hidden":"true",className:"pf-text-dots-loader__dots",children:[e.jsx("span",{className:"pf-text-dots-loader__first",children:"."}),e.jsx("span",{className:"pf-text-dots-loader__second",children:"."}),e.jsx("span",{className:"pf-text-dots-loader__third",children:"."})]})]})}function d({className:a,label:s,size:n="medium",...i}){return e.jsx("span",{className:m("pf-pulse-dot-loader",a),"data-size":n,role:s?"status":void 0,"aria-label":s,"aria-hidden":s?void 0:!0,...i})}l.__docgenInfo={description:"",methods:[],displayName:"TextDotsLoader",props:{size:{required:!1,tsType:{name:"union",raw:'"small" | "medium" | "large"',elements:[{name:"literal",value:'"small"'},{name:"literal",value:'"medium"'},{name:"literal",value:'"large"'}]},description:"",defaultValue:{value:'"medium"',computed:!1}},text:{required:!0,tsType:{name:"string"},description:"Visible status text supplied in the host's language."}}};d.__docgenInfo={description:"",methods:[],displayName:"PulseDotLoader",props:{size:{required:!1,tsType:{name:"union",raw:'"small" | "medium" | "large"',elements:[{name:"literal",value:'"small"'},{name:"literal",value:'"medium"'},{name:"literal",value:'"large"'}]},description:"",defaultValue:{value:'"medium"',computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Supply a translated loading label when the dot is the only status."}}};const p=["small","medium","large"],f={title:"Design System Package/Typing Loaders",component:l,args:{size:"medium",text:"Thinking"},argTypes:{size:{control:"inline-radio",options:p},text:{control:"text"}}},t={render:({size:a,text:s})=>e.jsxs("div",{className:"pf-typing-loaders-story",children:[e.jsx(d,{size:a}),e.jsx(l,{size:a,text:s})]})},r={},o={args:{text:"Loading response"},render:({size:a,text:s})=>e.jsx(d,{size:a,label:s})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: ({
    size,
    text
  }) => <div className="pf-typing-loaders-story">
      <PulseDotLoader size={size} />
      <TextDotsLoader size={size} text={text} />
    </div>
}`,...t.parameters?.docs?.source},description:{story:"The chat uses one decorative pulse dot and a single visible, translated status.",...t.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Loading response"
  },
  render: ({
    size,
    text
  }) => <PulseDotLoader size={size} label={text} />
}`,...o.parameters?.docs?.source}}};const h=["Playground","TextDots","PulseDot"];export{t as Playground,o as PulseDot,r as TextDots,h as __namedExportsOrder,f as default};
