import{j as e}from"./iframe-BvKG2hmr.js";import{C as l,b as p,a as d}from"./code-block-i42XEk9d.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./bundle-full-KU5bP7Fq.js";import"./index-ByhRK_9F.js";import"./index-2ma4wKeH.js";const{expect:m,waitFor:u,within:g}=__STORYBOOK_MODULE_TEST__;function h({code:t,language:n,theme:c,showHeader:i}){return e.jsxs(l,{className:"pf-story-code-block-preview",children:[i&&e.jsxs(p,{className:"pf-story-code-block-heading",children:[e.jsx("span",{children:"Response example"}),e.jsx("span",{children:n})]}),e.jsx(d,{"aria-label":"Code example",code:t,language:n,theme:c==="Design system"?void 0:c})]})}const E={title:"Components/ProxyAI/Code Block",id:"components-ai-conversation-code-block",component:h,tags:["autodocs"],args:{code:'const recipe = { name: "Oat drink", reviewed: false };',language:"typescript",theme:"Design system",showHeader:!0},argTypes:{code:{control:"text"},language:{control:"select",options:["typescript","json","css","text","unsupported-example"]},theme:{control:"select",options:["Design system","github-light","github-dark"]},showHeader:{control:"boolean"}},parameters:{docs:{description:{component:"CodeBlockCode highlights source with the content group’s syntax colors. The default follows the active light or dark scheme, including in Markdown code fences. Pass a named Shiki theme for an explicit override. Unsupported languages or themes show plain code."}}}},a={play:async({canvasElement:t})=>{await u(()=>m(g(t).getByLabelText("Code example")).toHaveTextContent('const recipe = { name: "Oat drink", reviewed: false };'))}},o={args:{theme:"github-dark"}},s={args:{language:"unsupported-example",code:"Readable fallback remains available."}},r={args:{code:"",showHeader:!1}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await waitFor(() => expect(within(canvasElement).getByLabelText("Code example")).toHaveTextContent('const recipe = { name: "Oat drink", reviewed: false };'));
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    theme: "github-dark"
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    language: "unsupported-example",
    code: "Readable fallback remains available."
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    code: "",
    showHeader: false
  }
}`,...r.parameters?.docs?.source}}};const S=["Playground","DarkSyntax","PlainFallback","Empty"];export{o as DarkSyntax,r as Empty,s as PlainFallback,a as Playground,S as __namedExportsOrder,E as default};
