import{r as i,j as o}from"./iframe-CdpVN9wH.js";/* empty css                      */import{R as x}from"./response-stream-DLW2FKLF.js";import{B as g}from"./button-DOB2hlTW.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-CEb0hA8-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./index-B8k91cqS.js";import"./slot-BR2Y4127.js";import"./useRender-D9vzExTY.js";import"./useRenderElement-DBh3SJYf.js";import"./Indicator-CpHSJyVh.js";import"./Button-BQz2HcXR.js";import"./useButton-Z0J-omoZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BtsMIpbh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CDW2E3ma.js";import"./createLucideIcon-Bx4kiNr9.js";const{expect:p,userEvent:y,waitFor:m,within:h}=__STORYBOOK_MODULE_TEST__;function S(e){const[t,l]=i.useState(0),[d,c]=i.useState(!1);return i.useEffect(()=>{c(!1)},[e.text,e.mode,e.speed,e.characterChunkSize]),o.jsxs("div",{className:"pf-story-contained-grid",children:[o.jsx("div",{"aria-label":"Streamed response",children:o.jsx(x,{textStream:e.text,mode:e.mode,speed:e.speed,characterChunkSize:e.characterChunkSize,onComplete:()=>c(!0)},`${t}:${e.text}:${e.mode}:${e.speed}:${e.characterChunkSize}`)}),o.jsx("output",{"aria-label":"Stream status",children:d?"Local stream complete":"Playing local text"}),o.jsx(g,{variant:"outline",onClick:()=>{c(!1),l(u=>u+1)},children:"Replay local text"})]})}const D={title:"Components/ProxyAI/Response Stream",id:"components-ai-conversation-response-stream",component:S,tags:["autodocs"],args:{text:"A local response arrives progressively.",mode:"typewriter",speed:90,characterChunkSize:8},argTypes:{text:{control:"text"},mode:{control:"inline-radio",options:["typewriter","fade"]},speed:{control:{type:"range",min:1,max:100}},characterChunkSize:{control:{type:"range",min:1,max:20}}},parameters:{docs:{description:{component:"Public API: textStream accepts a string or AsyncIterable<string>; mode chooses typewriter/fade; speed controls timing, with characterChunkSize, fadeDuration and segmentDelay overrides. as selects the output element; onComplete reports completion. useTextStream also exposes displayedText/isComplete/segments. The playground replays a local string and remounts when timing controls change. The completion output records observed callbacks, not network delivery. Fade animation completion and reduced-motion behavior need browser verification; cancellation, reconnection and server streaming belong to the host."}}}},a={play:async({canvasElement:e})=>{const t=h(e);await m(()=>p(t.getByLabelText("Streamed response")).toHaveTextContent("A local response arrives progressively.")),await p(t.getByLabelText("Stream status")).toHaveTextContent("Local stream complete"),await y.click(t.getByRole("button",{name:"Replay local text"})),await m(()=>p(t.getByLabelText("Stream status")).toHaveTextContent("Local stream complete"))}},r={args:{mode:"fade"}},n={args:{text:""}},s={args:{text:`First suggestion.
Second suggestion.
Review before applying.`,characterChunkSize:16}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await waitFor(() => expect(c.getByLabelText("Streamed response")).toHaveTextContent("A local response arrives progressively."));
    await expect(c.getByLabelText("Stream status")).toHaveTextContent("Local stream complete");
    await userEvent.click(c.getByRole("button", {
      name: "Replay local text"
    }));
    await waitFor(() => expect(c.getByLabelText("Stream status")).toHaveTextContent("Local stream complete"));
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    mode: "fade"
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    text: ""
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    text: "First suggestion.\\nSecond suggestion.\\nReview before applying.",
    characterChunkSize: 16
  }
}`,...s.parameters?.docs?.source}}};const I=["Playground","Fade","Empty","Multiline"];export{n as Empty,r as Fade,s as Multiline,a as Playground,I as __namedExportsOrder,D as default};
