import{r as y,j as t}from"./iframe-CNrmOxUU.js";import{B as E}from"./button-DCLvV-6D.js";import{a as b,F as v}from"./FormulationAgentWelcome-D0PsBWed.js";import{P as f,R as w,I as x}from"./IdeasAgentWelcome-B1AXyIlA.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";import"./composed-typography-C4xms17p.js";import"./message-circle-plus-D3dpWQGh.js";import"./panel-left-close-BctZqs7U.js";import"./chart-column-Md4F_qor.js";import"./leaf-BSPkfm3o.js";import"./copy-CbzqVyD1.js";import"./book-open-Dw13hY0n.js";import"./sparkles-Cgr13CWu.js";import"./at-sign-BgWUtU25.js";import"./clipboard-list-DRjSpGFv.js";import"./square-D64j-InR.js";import"./info-Cw9MLkPO.js";import"./chevron-right-DuVoHRiK.js";import"./composed-conversation-BVXT_SIQ.js";import"./prompt-suggestion-ynUpRDBj.js";import"./Text-Bt0O-SZf.js";import"./SecondaryNavigation-1U0P1WwG.js";import"./dropdown-menu-BY4BlVki.js";import"./menu-CpdC5Mol.js";import"./Separator-CZGwFj8V.js";import"./stringifyLocale-BMPUsiav.js";import"./input-D0WTQGcE.js";import"./circle-Dsy9hFyy.js";import"./ExpandableTextTrigger-IVqlqC8M.js";import"./ellipsis-Cri1xCXB.js";import"./plus-Cnzk0n2E.js";import"./collapsible-DLvPSKvr.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./search-field-Bjw0_0dO.js";import"./index.module-C6D1NF8y.js";import"./checkbox-CNPoe955.js";import"./minus-BtIINb55.js";import"./dialog-C48ISP_I.js";import"./overlay-dialog-D9Z2ASxw.js";import"./use-mobile-aXhyYgQ4.js";import"./separator-CY0axqhH.js";import"./sheet-BArGBHME.js";import"./skeleton-15SZqd6J.js";import"./panel-left-2p3cSX3C.js";import"./resizable-C2FjG4-0.js";import"./grip-vertical-D7TV5BqO.js";import"./panel-left-open-CCbxDrmm.js";import"./link-CcKA_GFb.js";import"./GradientButton-Dr4sV-gr.js";import"./input-field-Ct4eZ6XH.js";import"./number-field-BtRmBZca.js";import"./GradientIcon-Bd4RCQNU.js";import"./InfoAlert-DPaujrwQ.js";import"./circle-x-DNh5hHjW.js";import"./circle-check-big-Cd75i8SZ.js";import"./triangle-alert-BsCxWRH8.js";import"./EmptyState-CXc83DXZ.js";import"./StatusIndicator-B6I8dl5U.js";import"./proxy-ai-Bne865XO.js";import"./QuickActionCard-CFI3h1VG.js";import"./badge-Dkeo1nUP.js";import"./AIComposer-CJWfXKJT.js";import"./message-square-CGWV-t_5.js";import"./layers-D5Dsx4Z9.js";import"./prompt-input-EH8GeS26.js";import"./textarea-2pjUj096.js";import"./file-upload-Boy8PUO4.js";import"./arrow-up-right-Dph3hrwZ.js";import"./arrow-up-BGNlj2YI.js";import"./book-Dckz-iXF.js";const{expect:d,fn:B,userEvent:g,within:S}=__STORYBOOK_MODULE_TEST__;function P({surface:e,inline:o,onSelect:r}){const[R,h]=y.useState("No prompt selected"),[k,C]=y.useState(0),a=i=>{h(i),r(i)};return t.jsxs("div",{className:"pf-story-ai-assistant-agent-welcome-frame",children:[t.jsxs("div",{className:"pf-story-agent-welcome-actions",children:[t.jsx(E,{variant:"outline",onClick:()=>{C(i=>i+1),h("No prompt selected")},children:"Reset welcome"}),t.jsx("output",{"aria-label":"Selected prompt",children:R})]}),t.jsxs("div",{children:[e==="formulation"&&t.jsx(v,{inline:o,reopened:!0,onSuggestionClick:a}),e==="ideas"&&t.jsx(x,{onSuggestionClick:a}),e==="regulatory"&&t.jsx(w,{onSuggestionClick:a}),e==="prompt-card"&&t.jsx(b,{prompt:"Reduce sugar while preserving texture",onClick:()=>a("Reduce sugar while preserving texture")}),e==="choices"&&t.jsx(f,{onSuggestionClick:a,promptSuggestions:[{value:"prompt",label:"Reduce sugar while preserving texture"},{value:"panel",label:"Explore capabilities",onSelect:()=>a("Open capabilities action")}]})]},`${e}-${k}`)]})}const ze={title:"Patterns/ProxyAI/Agent welcome and prompt choices",id:"patterns-ai-agent-welcome-and-prompt-choices",component:P,subcomponents:{FormulationAgentWelcome:v,FormulationPromptCard:b,IdeasAgentWelcome:x,RegulatoryAgentWelcome:w,PromptSuggestions:f},tags:["autodocs"],args:{surface:"formulation",inline:!1,onSelect:B()},argTypes:{surface:{control:"select",options:["formulation","ideas","regulatory","choices","prompt-card"]},inline:{control:"boolean"},onSelect:{control:!1}},parameters:{docs:{description:{component:"Use these real agent introductions at the start of a conversation. Formulation's welcome owns the capability-page transition and browser dismissal; `inline` removes its outer page padding, and `reopened` explicitly overrides a remembered dismissal. Reset remounts that real component. Ideas and Regulatory are informational introductions: their compatibility `onSuggestionClick` prop is intentionally unused. Do not promise clickable choices there.\n\n### Anatomy and API\nFormulation combines a named dismiss button, capability action, informational tiles and tips. `FormulationPromptCard({prompt,onClick})` is a native button. `PromptSuggestions` takes stable value/label choices and optional labelKey, icon and onSelect. A choice with onSelect invokes that action instead of onSuggestionClick(label). The result here records the real callback; no conversation is started.\n\n### Accessibility and composition\nTab to the actual choices and press Enter or Space. Retain native button semantics and translated source labels. The host controls how a chosen prompt fills a composer, whether to submit, and where panel actions open. Do not merge the agent-specific compositions into a generic prompt input or change their dismissal persistence. Text and icons inherit the application's theme and existing shared controls."}}}},n={},s={args:{surface:"choices"},play:async({canvasElement:e,args:o})=>{const r=S(e);await g.click(r.getByRole("button",{name:/Reduce sugar/})),await d(o.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture"),await g.click(r.getByRole("button",{name:"Explore capabilities"})),await d(o.onSelect).toHaveBeenCalledWith("Open capabilities action")}},c={args:{surface:"prompt-card"},play:async({canvasElement:e,args:o})=>{S(e).getByRole("button",{name:/Reduce sugar/}).focus(),await g.keyboard("{Enter}"),await d(o.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture")}},p={args:{inline:!0}},m={args:{surface:"ideas"}},l={args:{surface:"regulatory"}},u={parameters:{docs:{description:{story:"The same formulation welcome: header and dismiss, capability navigation, four informational tiles, then tips. Only the capability tile navigates; informational tiles remain inert."}}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
