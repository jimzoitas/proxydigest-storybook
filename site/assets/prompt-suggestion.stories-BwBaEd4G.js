import{r as g,j as a}from"./iframe-BPeajDLF.js";import{l as h}from"./button-options-CPRis3fN.js";import{P as u}from"./prompt-suggestion-D675rC9g.js";import{B as b}from"./button-cdMVW2MV.js";import{S as v}from"./sparkles-BWxZRMtq.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./index-B8k91cqS.js";import"./slot-Dwg1s8vz.js";import"./useRender-fAgiKdFq.js";import"./useRenderElement-D7Hz2IRQ.js";import"./Indicator-BLISJSGm.js";import"./Button-CFFvQ2Ym.js";import"./useButton-CskMvgoJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DgIeVCz7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-LDK-Erxn.js";import"./createLucideIcon-CYtyuvSx.js";const{expect:c,userEvent:p,within:d}=__STORYBOOK_MODULE_TEST__;function x({text:t,...e}){const[o,l]=g.useState(""),m=e.size==="icon"||e.size?.startsWith("icon-");return a.jsxs("div",{className:"pf-story-prompt-suggestion-preview",children:[a.jsx(u,{...e,"aria-label":m?t:void 0,onClick:()=>l(t),children:m?a.jsx(v,{"aria-hidden":"true"}):t}),a.jsx("output",{"aria-label":"Selected suggestion",children:o||"Choose a suggestion"}),a.jsx(b,{variant:"outline",onClick:()=>l(""),children:"Reset example"})]})}const N={title:"Components/ProxyAI/Prompt Suggestion",id:"components-ai-conversation-prompt-suggestion",component:x,tags:["autodocs"],args:{text:"Create a low sugar recipe",highlight:"",disabled:!1,size:"lg",variant:"outline"},argTypes:{text:{control:"text"},highlight:{control:"text"},disabled:{control:"boolean"},size:{control:{type:"select",labels:h},options:["sm","default","lg","icon","icon-sm","icon-md","icon-lg"]},variant:{control:"select",options:["outline","ghost","default","secondary","destructive","link","ai","gradient-purple","gradient-amber"]}},parameters:{docs:{description:{component:"A native Button-backed suggested prompt. Public API: children, highlight, variant, size, className and native button props including disabled/onClick. A non-empty highlight enables list styling and emphasizes the first case-insensitive match; it does not perform filtering. Host code decides whether selection fills the composer or sends immediately. The local example only records the chosen text. Token migration remains separate from catalogue coverage."}}}},s={parameters:{docs:{description:{story:"This preview isolates the shared PromptSuggestion button. For the actual composed application appearance, open <a href='./?path=/docs/patterns-ai-agent-welcome-and-prompt-choices--docs' target='_top'>Existing agent welcome and prompt choices</a>. That example renders the production host and its real nested components; these primitive defaults are retained here."}}},play:async({canvasElement:t})=>{const e=d(t);await p.tab(),await p.keyboard("{Enter}"),await c(e.getByLabelText("Selected suggestion")).toHaveTextContent("Create a low sugar recipe")}},r={args:{highlight:"SUGAR",variant:"ghost",size:"sm"}},n={args:{highlight:"protein",variant:"ghost",size:"sm"}},i={args:{disabled:!0},play:async({canvasElement:t})=>{const e=d(t),o=e.getByRole("button",{name:"Create a low sugar recipe"});await c(o).toBeDisabled(),await p.click(o),await c(e.getByLabelText("Selected suggestion")).toHaveTextContent("Choose a suggestion")}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "This preview isolates the shared PromptSuggestion button. For the actual composed application appearance, open <a href='./?path=/docs/patterns-ai-agent-welcome-and-prompt-choices--docs' target='_top'>Existing agent welcome and prompt choices</a>. That example renders the production host and its real nested components; these primitive defaults are retained here."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect(c.getByLabelText("Selected suggestion")).toHaveTextContent("Create a low sugar recipe");
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    highlight: "SUGAR",
    variant: "ghost",
    size: "sm"
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    highlight: "protein",
    variant: "ghost",
    size: "sm"
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const button = c.getByRole("button", {
      name: "Create a low sugar recipe"
    });
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(c.getByLabelText("Selected suggestion")).toHaveTextContent("Choose a suggestion");
  }
}`,...i.parameters?.docs?.source}}};const U=["Playground","SearchMatch","NoMatch","Disabled"];export{i as Disabled,n as NoMatch,s as Playground,r as SearchMatch,U as __namedExportsOrder,N as default};
