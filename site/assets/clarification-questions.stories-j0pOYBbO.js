import{j as a,r as u}from"./iframe-DtSphGVc.js";/* empty css                      */import{C as l}from"./clarification-questions-BihST9Gb.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-conversation-vJW5tvsN.js";import"./prompt-suggestion-B0cObrrM.js";import"./button-fZ8R-AvC.js";import"./Indicator-Bp04mC6S.js";import"./loader-circle-CKvt71yS.js";import"./corner-down-right-cJFuF42Q.js";const{expect:c,fn:p,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__;function g(e){const[t,s]=u.useState("");return a.jsxs("div",{className:"pf-story-wide-grid",children:[a.jsx(l,{...e,onQuestionClick:i=>{s(i),e.onQuestionClick(i)}}),a.jsx("output",{"aria-live":"polite",children:t?`Selected: ${t}`:"Choose a follow-up question."})]})}const q={title:"Patterns/ProxyAI/Clarification Questions",id:"patterns-ai-clarification-questions",component:l,tags:["autodocs"],args:{questions:["What texture should we target?",{question:"Are there **allergen** restrictions?"}],onQuestionClick:p()},argTypes:{questions:{control:"object"},className:{control:"text"},onQuestionClick:{control:!1}},parameters:{docs:{description:{component:"Actual proxy-reusables ClarificationQuestions. questions accepts strings or objects with question/text; numbered lists are split and markdown bold markers removed. onQuestionClick receives the normalized displayed string. The fixture shows the chosen question locally; the host owns prompt insertion and AI requests. An empty normalized list renders nothing. This pattern retains the existing full-row prompt suggestion action, with no added checkbox or selection redesign."}}},render:e=>a.jsx(g,{...e})},r={},o={args:{questions:[`1) **Target texture?**
2. Allergen restrictions?`]},play:async({canvasElement:e,args:t})=>{const s=d(e);await m.click(s.getByRole("button",{name:"Target texture?"})),await c(t.onQuestionClick).toHaveBeenCalledWith("Target texture?"),await c(s.getByText("Selected: Target texture?")).toBeVisible()}},n={args:{questions:[]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    questions: ["1) **Target texture?**\\n2. Allergen restrictions?"]
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Target texture?"
    }));
    await expect(args.onQuestionClick).toHaveBeenCalledWith("Target texture?");
    await expect(canvas.getByText("Selected: Target texture?")).toBeVisible();
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    questions: []
  }
}`,...n.parameters?.docs?.source}}};const E=["Playground","NumberedList","Empty"];export{n as Empty,o as NumberedList,r as Playground,E as __namedExportsOrder,q as default};
