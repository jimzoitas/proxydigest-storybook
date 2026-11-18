import{r as y,j as t}from"./iframe-DtSphGVc.js";import{B as E}from"./button-fZ8R-AvC.js";import{a as b,F as v}from"./FormulationAgentWelcome-e5IHpkAY.js";import{P as f,R as w,I as x}from"./IdeasAgentWelcome-BgHJY7OI.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-Bp04mC6S.js";import"./loader-circle-CKvt71yS.js";import"./composed-typography-C2xltl5H.js";import"./message-circle-plus-Badt58ZZ.js";import"./panel-left-close-DPVB5O0o.js";import"./chart-column-BDSchV7m.js";import"./leaf-Dj0HwF3E.js";import"./copy-DiR9cVPh.js";import"./book-open-CX5GgdvW.js";import"./sparkles-CQT1l3Kh.js";import"./at-sign-BrKPEG_H.js";import"./clipboard-list-D_2l1KBw.js";import"./square-BJ5BMcfW.js";import"./info-CL2aBsV6.js";import"./chevron-right-BQGQi5Mt.js";import"./composed-conversation-vJW5tvsN.js";import"./prompt-suggestion-B0cObrrM.js";import"./Text-DDBllPkk.js";import"./SecondaryNavigation-CWHSmUYy.js";import"./dropdown-menu-A5VXVQeg.js";import"./menu-DdGXGi9E.js";import"./Separator-zO4vqkbE.js";import"./stringifyLocale-BMPUsiav.js";import"./input-DyU61ZsC.js";import"./circle-Vcizducv.js";import"./ExpandableTextTrigger-LpqP7O3o.js";import"./ellipsis-DnkWcaIX.js";import"./plus-B8P7xvWe.js";import"./collapsible-BSLT47gP.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./search-field-DZVst60G.js";import"./index.module-DhLSCc3a.js";import"./checkbox-DKGlpd5l.js";import"./minus-BGao5gPV.js";import"./dialog-BC8ikXUj.js";import"./overlay-dialog-C1iZUqKV.js";import"./use-mobile-1tRm5BE4.js";import"./separator-BwdFwkiw.js";import"./sheet-XDjP6Zxs.js";import"./skeleton-DVv_kbQS.js";import"./panel-left-C0w_LBUY.js";import"./resizable-dSlb91lb.js";import"./grip-vertical-RluI_O8_.js";import"./panel-left-open-CAu8nQiH.js";import"./link-BNbULD7h.js";import"./GradientButton-Bv51HFrV.js";import"./input-field-C3aWemRa.js";import"./number-field-BFJNFOZT.js";import"./GradientIcon-t3oMB4M_.js";import"./InfoAlert-DiU8Jp_-.js";import"./circle-x-vWSCmQWG.js";import"./circle-check-big-B8uilyJ9.js";import"./triangle-alert-ChMz1PIz.js";import"./EmptyState-DXhSJuUw.js";import"./StatusIndicator-Bo3bKUpn.js";import"./proxy-ai-A1bWLe4u.js";import"./QuickActionCard-B0wSpKEK.js";import"./badge-DMHfI2ir.js";import"./AIComposer-C4vLsv_b.js";import"./message-square-Ch9vIuZD.js";import"./layers-DWDYP9TM.js";import"./prompt-input-Ppo2LqLj.js";import"./textarea-BpsJnVJj.js";import"./file-upload-DLZInfkA.js";import"./arrow-up-right-6z7sDYWT.js";import"./arrow-up-4Y74wRAZ.js";import"./book-DZpU9TdD.js";const{expect:d,fn:B,userEvent:g,within:S}=__STORYBOOK_MODULE_TEST__;function P({surface:e,inline:o,onSelect:r}){const[R,h]=y.useState("No prompt selected"),[k,C]=y.useState(0),a=i=>{h(i),r(i)};return t.jsxs("div",{className:"pf-story-ai-assistant-agent-welcome-frame",children:[t.jsxs("div",{className:"pf-story-agent-welcome-actions",children:[t.jsx(E,{variant:"outline",onClick:()=>{C(i=>i+1),h("No prompt selected")},children:"Reset welcome"}),t.jsx("output",{"aria-label":"Selected prompt",children:R})]}),t.jsxs("div",{children:[e==="formulation"&&t.jsx(v,{inline:o,reopened:!0,onSuggestionClick:a}),e==="ideas"&&t.jsx(x,{onSuggestionClick:a}),e==="regulatory"&&t.jsx(w,{onSuggestionClick:a}),e==="prompt-card"&&t.jsx(b,{prompt:"Reduce sugar while preserving texture",onClick:()=>a("Reduce sugar while preserving texture")}),e==="choices"&&t.jsx(f,{onSuggestionClick:a,promptSuggestions:[{value:"prompt",label:"Reduce sugar while preserving texture"},{value:"panel",label:"Explore capabilities",onSelect:()=>a("Open capabilities action")}]})]},`${e}-${k}`)]})}const ze={title:"Patterns/ProxyAI/Agent welcome and prompt choices",id:"patterns-ai-agent-welcome-and-prompt-choices",component:P,subcomponents:{FormulationAgentWelcome:v,FormulationPromptCard:b,IdeasAgentWelcome:x,RegulatoryAgentWelcome:w,PromptSuggestions:f},tags:["autodocs"],args:{surface:"formulation",inline:!1,onSelect:B()},argTypes:{surface:{control:"select",options:["formulation","ideas","regulatory","choices","prompt-card"]},inline:{control:"boolean"},onSelect:{control:!1}},parameters:{docs:{description:{component:"Use these real agent introductions at the start of a conversation. Formulation's welcome owns the capability-page transition and browser dismissal; `inline` removes its outer page padding, and `reopened` explicitly overrides a remembered dismissal. Reset remounts that real component. Ideas and Regulatory are informational introductions: their compatibility `onSuggestionClick` prop is intentionally unused. Do not promise clickable choices there.\n\n### Anatomy and API\nFormulation combines a named dismiss button, capability action, informational tiles and tips. `FormulationPromptCard({prompt,onClick})` is a native button. `PromptSuggestions` takes stable value/label choices and optional labelKey, icon and onSelect. A choice with onSelect invokes that action instead of onSuggestionClick(label). The result here records the real callback; no conversation is started.\n\n### Accessibility and composition\nTab to the actual choices and press Enter or Space. Retain native button semantics and translated source labels. The host controls how a chosen prompt fills a composer, whether to submit, and where panel actions open. Do not merge the agent-specific compositions into a generic prompt input or change their dismissal persistence. Text and icons inherit the application's theme and existing shared controls."}}}},n={},s={args:{surface:"choices"},play:async({canvasElement:e,args:o})=>{const r=S(e);await g.click(r.getByRole("button",{name:/Reduce sugar/})),await d(o.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture"),await g.click(r.getByRole("button",{name:"Explore capabilities"})),await d(o.onSelect).toHaveBeenCalledWith("Open capabilities action")}},c={args:{surface:"prompt-card"},play:async({canvasElement:e,args:o})=>{S(e).getByRole("button",{name:/Reduce sugar/}).focus(),await g.keyboard("{Enter}"),await d(o.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture")}},p={args:{inline:!0}},m={args:{surface:"ideas"}},l={args:{surface:"regulatory"}},u={parameters:{docs:{description:{story:"The same formulation welcome: header and dismiss, capability navigation, four informational tiles, then tips. Only the capability tile navigates; informational tiles remain inert."}}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "choices"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: /Reduce sugar/
    }));
    await expect(args.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture");
    await userEvent.click(canvas.getByRole("button", {
      name: "Explore capabilities"
    }));
    await expect(args.onSelect).toHaveBeenCalledWith("Open capabilities action");
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "prompt-card"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    within(canvasElement).getByRole("button", {
      name: /Reduce sugar/
    }).focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture");
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "ideas"
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "regulatory"
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "The same formulation welcome: header and dismiss, capability navigation, four informational tiles, then tips. Only the capability tile navigates; informational tiles remain inert."
      }
    }
  }
}`,...u.parameters?.docs?.source}}};const Ge=["Playground","PromptCallback","PromptCardKeyboard","InlineFormulation","Ideas","Regulatory","Anatomy"];export{u as Anatomy,m as Ideas,p as InlineFormulation,n as Playground,s as PromptCallback,c as PromptCardKeyboard,l as Regulatory,Ge as __namedExportsOrder,ze as default};
