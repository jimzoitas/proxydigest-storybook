import{r as y,j as t}from"./iframe-Dl1lDpzy.js";import{B as E}from"./button-BSELBa7P.js";import{a as b,F as v}from"./FormulationAgentWelcome-B6skbar9.js";import{P as f,R as w,I as x}from"./IdeasAgentWelcome-CfBNjvOJ.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-B4a0lBmn.js";import"./loader-circle-Nde9cJwr.js";import"./composed-typography-BakEe9F7.js";import"./message-circle-plus-BFbWI-28.js";import"./panel-left-close-niwSu3x-.js";import"./chart-column-DZd8YIIT.js";import"./leaf-c_I1Ns4y.js";import"./copy-BpOm71SP.js";import"./book-open-BhWX7se3.js";import"./sparkles-CxIusHsX.js";import"./at-sign-AmerBLQ9.js";import"./clipboard-list-CBdmTo9C.js";import"./square-CyUSMXHH.js";import"./info-rupBc8VD.js";import"./chevron-right-BoGOSJYF.js";import"./composed-conversation-BYjiS4Mt.js";import"./prompt-suggestion-CY3HLPDh.js";import"./Text-ClOD3Eta.js";import"./SecondaryNavigation-CvXnT3en.js";import"./dropdown-menu-lQucYkwu.js";import"./menu-dmM5Em3E.js";import"./Separator-DTHddR52.js";import"./stringifyLocale-BMPUsiav.js";import"./input-C8Jgleae.js";import"./circle-CDbQ0yTh.js";import"./ExpandableTextTrigger-ANwSUy8r.js";import"./ellipsis-B4lQx-Pn.js";import"./plus-DHbYhL9E.js";import"./collapsible-xn5OXJtJ.js";import"./useCollapsiblePanel-B_jgOLxt.js";import"./search-field-ezvuKQT2.js";import"./index.module-CdUWkv7M.js";import"./checkbox-DoW35lTr.js";import"./minus-D8gY9Q7x.js";import"./dialog-Bc3pQdT_.js";import"./overlay-dialog-BFwsuOBu.js";import"./use-mobile-9rIIVi9O.js";import"./separator-B86NkOt7.js";import"./sheet-BXvHeCVK.js";import"./skeleton-Bv6B6lMS.js";import"./panel-left-DqiUJ_lt.js";import"./resizable-B_NVzpQl.js";import"./grip-vertical-Cp8YKylH.js";import"./panel-left-open-DfTiNGUd.js";import"./link-ufvDFM6r.js";import"./GradientButton-RD35Tkr3.js";import"./input-field-FjwkJQ4x.js";import"./number-field-CEJ0GWgI.js";import"./GradientIcon-B3RLh_4a.js";import"./InfoAlert-C9tBLrEv.js";import"./circle-x-BclgWsgb.js";import"./circle-check-big-DFUocRZ7.js";import"./triangle-alert-B1vR27k9.js";import"./EmptyState-CGwjAhXl.js";import"./StatusIndicator-D2P0pzAK.js";import"./proxy-ai-CndoLBw0.js";import"./QuickActionCard-Cw3XxoFK.js";import"./badge-C_gh9Fxq.js";import"./AIComposer-DOSqBxNu.js";import"./message-square-B11qfzk-.js";import"./layers-BthGqzMB.js";import"./prompt-input-DT6yLGch.js";import"./textarea-rhsJmV8-.js";import"./file-upload-DXL6MHYm.js";import"./arrow-up-right-D7ECQk3z.js";import"./arrow-up-Bt_x70qJ.js";import"./book-DPlGsCzF.js";const{expect:d,fn:B,userEvent:g,within:S}=__STORYBOOK_MODULE_TEST__;function P({surface:e,inline:o,onSelect:r}){const[R,h]=y.useState("No prompt selected"),[k,C]=y.useState(0),a=i=>{h(i),r(i)};return t.jsxs("div",{className:"pf-story-ai-assistant-agent-welcome-frame",children:[t.jsxs("div",{className:"pf-story-agent-welcome-actions",children:[t.jsx(E,{variant:"outline",onClick:()=>{C(i=>i+1),h("No prompt selected")},children:"Reset welcome"}),t.jsx("output",{"aria-label":"Selected prompt",children:R})]}),t.jsxs("div",{children:[e==="formulation"&&t.jsx(v,{inline:o,reopened:!0,onSuggestionClick:a}),e==="ideas"&&t.jsx(x,{onSuggestionClick:a}),e==="regulatory"&&t.jsx(w,{onSuggestionClick:a}),e==="prompt-card"&&t.jsx(b,{prompt:"Reduce sugar while preserving texture",onClick:()=>a("Reduce sugar while preserving texture")}),e==="choices"&&t.jsx(f,{onSuggestionClick:a,promptSuggestions:[{value:"prompt",label:"Reduce sugar while preserving texture"},{value:"panel",label:"Explore capabilities",onSelect:()=>a("Open capabilities action")}]})]},`${e}-${k}`)]})}const ze={title:"Patterns/ProxyAI/Agent welcome and prompt choices",id:"patterns-ai-agent-welcome-and-prompt-choices",component:P,subcomponents:{FormulationAgentWelcome:v,FormulationPromptCard:b,IdeasAgentWelcome:x,RegulatoryAgentWelcome:w,PromptSuggestions:f},tags:["autodocs"],args:{surface:"formulation",inline:!1,onSelect:B()},argTypes:{surface:{control:"select",options:["formulation","ideas","regulatory","choices","prompt-card"]},inline:{control:"boolean"},onSelect:{control:!1}},parameters:{docs:{description:{component:"Use these real agent introductions at the start of a conversation. Formulation's welcome owns the capability-page transition and browser dismissal; `inline` removes its outer page padding, and `reopened` explicitly overrides a remembered dismissal. Reset remounts that real component. Ideas and Regulatory are informational introductions: their compatibility `onSuggestionClick` prop is intentionally unused. Do not promise clickable choices there.\n\n### Anatomy and API\nFormulation combines a named dismiss button, capability action, informational tiles and tips. `FormulationPromptCard({prompt,onClick})` is a native button. `PromptSuggestions` takes stable value/label choices and optional labelKey, icon and onSelect. A choice with onSelect invokes that action instead of onSuggestionClick(label). The result here records the real callback; no conversation is started.\n\n### Accessibility and composition\nTab to the actual choices and press Enter or Space. Retain native button semantics and translated source labels. The host controls how a chosen prompt fills a composer, whether to submit, and where panel actions open. Do not merge the agent-specific compositions into a generic prompt input or change their dismissal persistence. Text and icons inherit the application's theme and existing shared controls."}}}},n={},s={args:{surface:"choices"},play:async({canvasElement:e,args:o})=>{const r=S(e);await g.click(r.getByRole("button",{name:/Reduce sugar/})),await d(o.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture"),await g.click(r.getByRole("button",{name:"Explore capabilities"})),await d(o.onSelect).toHaveBeenCalledWith("Open capabilities action")}},c={args:{surface:"prompt-card"},play:async({canvasElement:e,args:o})=>{S(e).getByRole("button",{name:/Reduce sugar/}).focus(),await g.keyboard("{Enter}"),await d(o.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture")}},p={args:{inline:!0}},m={args:{surface:"ideas"}},l={args:{surface:"regulatory"}},u={parameters:{docs:{description:{story:"The same formulation welcome: header and dismiss, capability navigation, four informational tiles, then tips. Only the capability tile navigates; informational tiles remain inert."}}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
