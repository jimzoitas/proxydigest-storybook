import{r as y,j as t}from"./iframe-BPqeFqF_.js";import{B as E}from"./button-CY8j4oTw.js";import{a as b,F as v}from"./FormulationAgentWelcome-BWj2zgKU.js";import{P as f,R as w,I as x}from"./IdeasAgentWelcome-DstWLNug.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-D-WhyHdK.js";import"./loader-circle-Di0UvZN9.js";import"./composed-typography-BVYc5ruV.js";import"./message-circle-plus-pNrDG4mH.js";import"./panel-left-close-B-09OZdU.js";import"./chart-column-BELELNk9.js";import"./leaf-DgeEyM4K.js";import"./copy-DoMhFNVZ.js";import"./book-open-Bd0jE3vd.js";import"./sparkles-J3u52tlJ.js";import"./at-sign-DL531eyS.js";import"./clipboard-list-BJwlqEHH.js";import"./square-f2L8dpJ6.js";import"./info-VrIrpNHN.js";import"./chevron-right-Cjk-HvYK.js";import"./composed-conversation-BOeByJn-.js";import"./prompt-suggestion-BlOThrI1.js";import"./Text-CJ4xWETn.js";import"./SecondaryNavigation-CPEwRgBb.js";import"./dropdown-menu-dGPn6CNe.js";import"./menu-BoQpY8ab.js";import"./Separator-C-DTjUAn.js";import"./stringifyLocale-BMPUsiav.js";import"./input-jo3goDR4.js";import"./circle-eENTCEVT.js";import"./ExpandableTextTrigger-_IhaZ5im.js";import"./ellipsis-Be2sojDE.js";import"./plus-CjOgBVVM.js";import"./collapsible-Clx_FpOz.js";import"./useCollapsiblePanel-By72snYP.js";import"./search-field-DpJ5Lg1i.js";import"./index.module-LPyEgvGY.js";import"./checkbox-N6zN72Sw.js";import"./minus-LBppxXmt.js";import"./dialog-C3j1F8hO.js";import"./overlay-dialog-9d4oFPMz.js";import"./use-mobile-DD1_lPiH.js";import"./separator-DG9-XOmg.js";import"./sheet-DvHAUoAm.js";import"./skeleton-Bqtcu_hj.js";import"./panel-left-D9DkfazW.js";import"./resizable-Bgg8Q7qz.js";import"./grip-vertical-CrMeTnda.js";import"./panel-left-open-DSNVySc5.js";import"./link-BLfpTZLU.js";import"./GradientButton-CtPQ2DPS.js";import"./input-field-C7uOhGwj.js";import"./number-field-D4gITXge.js";import"./GradientIcon-CZ5awOon.js";import"./InfoAlert-DGQESaKQ.js";import"./circle-x-CuM_ybQ2.js";import"./circle-check-big-DV37blWA.js";import"./triangle-alert-CsRHjKus.js";import"./EmptyState-B018CoMR.js";import"./StatusIndicator-DYYjfeCH.js";import"./proxy-ai-PzNQRESV.js";import"./QuickActionCard-3QKGHVEg.js";import"./badge-h-1BWkpz.js";import"./AIComposer-BXaSjtTk.js";import"./message-square-DOyUlF_a.js";import"./layers-C51lkqp0.js";import"./prompt-input-DiV4rhsc.js";import"./textarea-BRyeuo5x.js";import"./file-upload-D3fImp5M.js";import"./arrow-up-right-_2AcwrF7.js";import"./arrow-up-CKEF8_eA.js";import"./book-BvsMoj6Y.js";const{expect:d,fn:B,userEvent:g,within:S}=__STORYBOOK_MODULE_TEST__;function P({surface:e,inline:o,onSelect:r}){const[R,h]=y.useState("No prompt selected"),[k,C]=y.useState(0),a=i=>{h(i),r(i)};return t.jsxs("div",{className:"pf-story-ai-assistant-agent-welcome-frame",children:[t.jsxs("div",{className:"pf-story-agent-welcome-actions",children:[t.jsx(E,{variant:"outline",onClick:()=>{C(i=>i+1),h("No prompt selected")},children:"Reset welcome"}),t.jsx("output",{"aria-label":"Selected prompt",children:R})]}),t.jsxs("div",{children:[e==="formulation"&&t.jsx(v,{inline:o,reopened:!0,onSuggestionClick:a}),e==="ideas"&&t.jsx(x,{onSuggestionClick:a}),e==="regulatory"&&t.jsx(w,{onSuggestionClick:a}),e==="prompt-card"&&t.jsx(b,{prompt:"Reduce sugar while preserving texture",onClick:()=>a("Reduce sugar while preserving texture")}),e==="choices"&&t.jsx(f,{onSuggestionClick:a,promptSuggestions:[{value:"prompt",label:"Reduce sugar while preserving texture"},{value:"panel",label:"Explore capabilities",onSelect:()=>a("Open capabilities action")}]})]},`${e}-${k}`)]})}const ze={title:"Patterns/ProxyAI/Agent welcome and prompt choices",id:"patterns-ai-agent-welcome-and-prompt-choices",component:P,subcomponents:{FormulationAgentWelcome:v,FormulationPromptCard:b,IdeasAgentWelcome:x,RegulatoryAgentWelcome:w,PromptSuggestions:f},tags:["autodocs"],args:{surface:"formulation",inline:!1,onSelect:B()},argTypes:{surface:{control:"select",options:["formulation","ideas","regulatory","choices","prompt-card"]},inline:{control:"boolean"},onSelect:{control:!1}},parameters:{docs:{description:{component:"Use these real agent introductions at the start of a conversation. Formulation's welcome owns the capability-page transition and browser dismissal; `inline` removes its outer page padding, and `reopened` explicitly overrides a remembered dismissal. Reset remounts that real component. Ideas and Regulatory are informational introductions: their compatibility `onSuggestionClick` prop is intentionally unused. Do not promise clickable choices there.\n\n### Anatomy and API\nFormulation combines a named dismiss button, capability action, informational tiles and tips. `FormulationPromptCard({prompt,onClick})` is a native button. `PromptSuggestions` takes stable value/label choices and optional labelKey, icon and onSelect. A choice with onSelect invokes that action instead of onSuggestionClick(label). The result here records the real callback; no conversation is started.\n\n### Accessibility and composition\nTab to the actual choices and press Enter or Space. Retain native button semantics and translated source labels. The host controls how a chosen prompt fills a composer, whether to submit, and where panel actions open. Do not merge the agent-specific compositions into a generic prompt input or change their dismissal persistence. Text and icons inherit the application's theme and existing shared controls."}}}},n={},s={args:{surface:"choices"},play:async({canvasElement:e,args:o})=>{const r=S(e);await g.click(r.getByRole("button",{name:/Reduce sugar/})),await d(o.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture"),await g.click(r.getByRole("button",{name:"Explore capabilities"})),await d(o.onSelect).toHaveBeenCalledWith("Open capabilities action")}},c={args:{surface:"prompt-card"},play:async({canvasElement:e,args:o})=>{S(e).getByRole("button",{name:/Reduce sugar/}).focus(),await g.keyboard("{Enter}"),await d(o.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture")}},p={args:{inline:!0}},m={args:{surface:"ideas"}},l={args:{surface:"regulatory"}},u={parameters:{docs:{description:{story:"The same formulation welcome: header and dismiss, capability navigation, four informational tiles, then tips. Only the capability tile navigates; informational tiles remain inert."}}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
