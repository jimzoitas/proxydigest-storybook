import{r as m,j as a}from"./iframe-CNrmOxUU.js";import{l as h}from"./button-options-CPRis3fN.js";import{P as u}from"./prompt-suggestion-ynUpRDBj.js";import{B as b}from"./button-DCLvV-6D.js";import{S as v}from"./sparkles-Cgr13CWu.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";const{expect:c,userEvent:l,within:g}=__STORYBOOK_MODULE_TEST__;function x({text:t,...e}){const[o,p]=m.useState(""),d=e.size==="icon"||e.size?.startsWith("icon-");return a.jsxs("div",{className:"pf-story-prompt-suggestion-preview",children:[a.jsx(u,{...e,"aria-label":d?t:void 0,onClick:()=>p(t),children:d?a.jsx(v,{"aria-hidden":"true"}):t}),a.jsx("output",{"aria-label":"Selected suggestion",children:o||"Choose a suggestion"}),a.jsx(b,{variant:"outline",onClick:()=>p(""),children:"Reset example"})]})}const B={title:"Components/ProxyAI/Prompt Suggestion",id:"components-ai-conversation-prompt-suggestion",component:x,tags:["autodocs"],args:{text:"Create a low sugar recipe",highlight:"",disabled:!1,size:"lg",variant:"outline"},argTypes:{text:{control:"text"},highlight:{control:"text"},disabled:{control:"boolean"},size:{control:{type:"select",labels:h},options:["sm","default","lg","icon","icon-sm","icon-md","icon-lg"]},variant:{control:"select",options:["outline","ghost","default","secondary","destructive","link","ai","gradient-purple","gradient-amber"]}},parameters:{docs:{description:{component:"A native Button-backed suggested prompt. Public API: children, highlight, variant, size, className and native button props including disabled/onClick. A non-empty highlight enables list styling and emphasizes the first case-insensitive match; it does not perform filtering. Host code decides whether selection fills the composer or sends immediately. The local example only records the chosen text. Token migration remains separate from catalogue coverage."}}}},s={parameters:{docs:{description:{story:"This preview isolates the shared PromptSuggestion button. For the actual composed application appearance, open <a href='./?path=/docs/patterns-ai-agent-welcome-and-prompt-choices--docs' target='_top'>Existing agent welcome and prompt choices</a>. That example renders the production host and its real nested components; these primitive defaults are retained here."}}},play:async({canvasElement:t})=>{const e=g(t);await l.tab(),await l.keyboard("{Enter}"),await c(e.getByLabelText("Selected suggestion")).toHaveTextContent("Create a low sugar recipe")}},n={args:{highlight:"SUGAR",variant:"ghost",size:"sm"}},r={args:{highlight:"protein",variant:"ghost",size:"sm"}},i={args:{disabled:!0},play:async({canvasElement:t})=>{const e=g(t),o=e.getByRole("button",{name:"Create a low sugar recipe"});await c(o).toBeDisabled(),await l.click(o),await c(e.getByLabelText("Selected suggestion")).toHaveTextContent("Choose a suggestion")}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    highlight: "SUGAR",
    variant: "ghost",
    size: "sm"
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    highlight: "protein",
    variant: "ghost",
    size: "sm"
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const z=["Playground","SearchMatch","NoMatch","Disabled"];export{i as Disabled,r as NoMatch,s as Playground,n as SearchMatch,z as __namedExportsOrder,B as default};
