import{r as y,j as t}from"./iframe-BUYvqojb.js";import{B as E}from"./button-E1P9U0l7.js";import{a as b,F as v}from"./FormulationAgentWelcome-BjsWpz7f.js";import{P as f,R as w,I as x}from"./IdeasAgentWelcome-1RMuT8R8.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-s8N6TCvb.js";import"./loader-circle-DGnXu8Am.js";import"./composed-typography-CteEaQGM.js";import"./message-circle-plus-CZ5nI0_U.js";import"./panel-left-close-BKKRWnw9.js";import"./chart-column-xQh1r05x.js";import"./leaf-tbyM7DW0.js";import"./copy-BUVdQ-Fy.js";import"./book-open-ByZDKZZ8.js";import"./sparkles-BTWPUFRp.js";import"./at-sign-DxBvx20U.js";import"./clipboard-list-BUeDPpb2.js";import"./square-Cn5Yewdx.js";import"./info-C0ASPgRd.js";import"./chevron-right-Bp52iU-K.js";import"./composed-conversation-CcT-ZsRF.js";import"./prompt-suggestion-CyP0zkG9.js";import"./Text-C0MHWR1N.js";import"./SecondaryNavigation-DWuSJqRH.js";import"./dropdown-menu-C98lbUqj.js";import"./menu-CRzVkpHX.js";import"./Separator-QYl7fCgp.js";import"./stringifyLocale-BMPUsiav.js";import"./input-hpi2s7KK.js";import"./circle-BUHAxp54.js";import"./ExpandableTextTrigger-UFE-JrRd.js";import"./ellipsis-Ed3Q4w1e.js";import"./plus-BMhHet3E.js";import"./collapsible-DzpN9VOt.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./search-field-DJuMOTnx.js";import"./index.module-Qu6aMwLF.js";import"./checkbox-CUwwtwtS.js";import"./minus-BrWs8s8L.js";import"./dialog-CUkse23B.js";import"./overlay-dialog-DlAH9sob.js";import"./use-mobile-9YnURjwY.js";import"./separator-Dwk_2pS2.js";import"./sheet-BjvXOhzX.js";import"./skeleton-svpF5_iz.js";import"./panel-left-BBhoObVs.js";import"./resizable-kPIzhQqZ.js";import"./grip-vertical-DvDEcdFd.js";import"./panel-left-open-BBnThybZ.js";import"./link-BKB4ZxWr.js";import"./GradientButton-Br1a2ete.js";import"./input-field-m7pG2QA9.js";import"./number-field-BUX7ZIOF.js";import"./GradientIcon-BS3FLoDQ.js";import"./InfoAlert-CEJ9YGjJ.js";import"./circle-x-eCKVQOUX.js";import"./circle-check-big-BVtgRX8w.js";import"./triangle-alert-DcNDE-9R.js";import"./EmptyState-Cybye966.js";import"./StatusIndicator-Ch1uPuD9.js";import"./proxy-ai-BQbBiqH7.js";import"./QuickActionCard-Ciqip4KC.js";import"./badge-Cx_pE7N0.js";import"./AIComposer-YtgNQGEx.js";import"./message-square-D4noYE_t.js";import"./layers-CZD6EF1G.js";import"./prompt-input-Drr14PkY.js";import"./textarea-BfG51GQj.js";import"./file-upload-DXZy2fgy.js";import"./arrow-up-right-CdLcjPfD.js";import"./arrow-up-CulU8AR7.js";import"./book-o2efcHVa.js";const{expect:d,fn:B,userEvent:g,within:S}=__STORYBOOK_MODULE_TEST__;function P({surface:e,inline:o,onSelect:r}){const[R,h]=y.useState("No prompt selected"),[k,C]=y.useState(0),a=i=>{h(i),r(i)};return t.jsxs("div",{className:"pf-story-ai-assistant-agent-welcome-frame",children:[t.jsxs("div",{className:"pf-story-agent-welcome-actions",children:[t.jsx(E,{variant:"outline",onClick:()=>{C(i=>i+1),h("No prompt selected")},children:"Reset welcome"}),t.jsx("output",{"aria-label":"Selected prompt",children:R})]}),t.jsxs("div",{children:[e==="formulation"&&t.jsx(v,{inline:o,reopened:!0,onSuggestionClick:a}),e==="ideas"&&t.jsx(x,{onSuggestionClick:a}),e==="regulatory"&&t.jsx(w,{onSuggestionClick:a}),e==="prompt-card"&&t.jsx(b,{prompt:"Reduce sugar while preserving texture",onClick:()=>a("Reduce sugar while preserving texture")}),e==="choices"&&t.jsx(f,{onSuggestionClick:a,promptSuggestions:[{value:"prompt",label:"Reduce sugar while preserving texture"},{value:"panel",label:"Explore capabilities",onSelect:()=>a("Open capabilities action")}]})]},`${e}-${k}`)]})}const ze={title:"Patterns/ProxyAI/Agent welcome and prompt choices",id:"patterns-ai-agent-welcome-and-prompt-choices",component:P,subcomponents:{FormulationAgentWelcome:v,FormulationPromptCard:b,IdeasAgentWelcome:x,RegulatoryAgentWelcome:w,PromptSuggestions:f},tags:["autodocs"],args:{surface:"formulation",inline:!1,onSelect:B()},argTypes:{surface:{control:"select",options:["formulation","ideas","regulatory","choices","prompt-card"]},inline:{control:"boolean"},onSelect:{control:!1}},parameters:{docs:{description:{component:"Use these real agent introductions at the start of a conversation. Formulation's welcome owns the capability-page transition and browser dismissal; `inline` removes its outer page padding, and `reopened` explicitly overrides a remembered dismissal. Reset remounts that real component. Ideas and Regulatory are informational introductions: their compatibility `onSuggestionClick` prop is intentionally unused. Do not promise clickable choices there.\n\n### Anatomy and API\nFormulation combines a named dismiss button, capability action, informational tiles and tips. `FormulationPromptCard({prompt,onClick})` is a native button. `PromptSuggestions` takes stable value/label choices and optional labelKey, icon and onSelect. A choice with onSelect invokes that action instead of onSuggestionClick(label). The result here records the real callback; no conversation is started.\n\n### Accessibility and composition\nTab to the actual choices and press Enter or Space. Retain native button semantics and translated source labels. The host controls how a chosen prompt fills a composer, whether to submit, and where panel actions open. Do not merge the agent-specific compositions into a generic prompt input or change their dismissal persistence. Text and icons inherit the application's theme and existing shared controls."}}}},n={},s={args:{surface:"choices"},play:async({canvasElement:e,args:o})=>{const r=S(e);await g.click(r.getByRole("button",{name:/Reduce sugar/})),await d(o.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture"),await g.click(r.getByRole("button",{name:"Explore capabilities"})),await d(o.onSelect).toHaveBeenCalledWith("Open capabilities action")}},c={args:{surface:"prompt-card"},play:async({canvasElement:e,args:o})=>{S(e).getByRole("button",{name:/Reduce sugar/}).focus(),await g.keyboard("{Enter}"),await d(o.onSelect).toHaveBeenCalledWith("Reduce sugar while preserving texture")}},p={args:{inline:!0}},m={args:{surface:"ideas"}},l={args:{surface:"regulatory"}},u={parameters:{docs:{description:{story:"The same formulation welcome: header and dismiss, capability navigation, four informational tiles, then tips. Only the capability tile navigates; informational tiles remain inert."}}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
