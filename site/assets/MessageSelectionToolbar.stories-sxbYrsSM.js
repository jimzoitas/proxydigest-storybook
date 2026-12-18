import{j as e,r as l}from"./iframe-BmFy8gx5.js";import{B as w}from"./button-B7MOjuOw.js";import{M as k}from"./MessageSelectionToolbar-DbUIIKDp.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BgtoY8HU.js";import"./useRender-C1RI1sQf.js";import"./useRenderElement-BRUWmUsH.js";import"./Indicator-AUZB7aDo.js";import"./cn-a2cGjBH1.js";import"./Button-BEI8A76w.js";import"./useButton-D27Z3OPS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CMpXMOSj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BM-vnDPm.js";import"./createLucideIcon-DdAF4A4O.js";import"./composed-trigger-BCuccnjF.js";import"./numeric-defaults-BBH2NAi5.js";import"./index-C0HSthtJ.js";import"./index-Bl0Mu4Nq.js";import"./useTranslation-CO-LdhUb.js";import"./quote-DkMu0Oaf.js";const{expect:h,userEvent:y,within:a}=__STORYBOOK_MODULE_TEST__;function x({text:t,placement:n,initialOpen:o=!1}){const s=l.useRef(null),[b,r]=l.useState(null),[f,c]=l.useState("No selection action");return l.useLayoutEffect(()=>{o&&s.current&&r(s.current.getBoundingClientRect())},[o]),e.jsxs("div",{className:"pf-story-ai-assistant-message-selection-toolbar-frame",children:[e.jsx("p",{ref:s,className:"pf-story-ai-assistant-message-selection-toolbar-message",children:t}),!o&&e.jsxs(e.Fragment,{children:[e.jsx(w,{onClick:()=>{const g=s.current?.getBoundingClientRect()??new DOMRect(24,120,440,60);r(n==="near-top"?new DOMRect(g.left,12,g.width||440,32):g),c("Selection toolbar open")},children:"Show selection action"}),e.jsx(w,{variant:"outline",onClick:()=>c("Clicked outside selection"),children:"Outside action"}),e.jsx("output",{"aria-label":"Selection outcome",children:f})]}),b&&e.jsx(k,{rect:b,onAsk:()=>{c(`Ask about: ${t}`),r(null)},onDismiss:()=>{c("Selection dismissed"),r(null)}})]})}const K={title:"Patterns/ProxyAI/Message Selection Action",id:"patterns-ai-message-selection-action",component:x,tags:["autodocs"],args:{text:"Compare the texture implications of the proposed ingredients.",placement:"normal"},argTypes:{text:{control:"text"},placement:{control:"inline-radio",options:["normal","near-top"]}},parameters:{docs:{story:{inline:!1,height:420},description:{component:"Actual MessageSelectionToolbar public API: rect (DOMRect), onAsk and onDismiss. It portals to document.body, centers over the supplied selection, and flips below selections near the viewport top. Pointer-down outside dismisses it; mouse-down on Ask preserves the selection. The host owns obtaining the text/range, keyboard access to opening the action, resetting selection and inserting the quoted prompt. This fixture provides an explicit keyboard-accessible opener using the real paragraph rectangle, or a near-top rectangle for the flip state. Ask and dismissal are observable local actions. This is not a simulated browser text-selection engine; positioning, zoom, scrolling and clipping need browser inspection. The existing toolbar does not implement Escape dismissal itself."}}},render:t=>e.jsx(x,{...t})},p={args:{initialOpen:!0},parameters:{docs:{story:{inline:!1,height:420},description:{story:"The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."}}},play:async()=>{await h(await a(document.body).findByRole("button",{name:/ask proxy/i})).toBeVisible()}},m={play:async({canvasElement:t,args:n})=>{const o=a(t);await y.click(o.getByRole("button",{name:"Show selection action"})),(await a(document.body).findByRole("button",{name:/ask proxy/i})).focus(),await y.keyboard("{Enter}"),await h(o.getByLabelText("Selection outcome")).toHaveTextContent(`Ask about: ${n.text}`)}},d={play:async({canvasElement:t})=>{const n=a(t);await y.click(n.getByRole("button",{name:"Show selection action"})),await a(document.body).findByRole("button",{name:/ask proxy/i}),await y.click(n.getByRole("button",{name:"Outside action"})),await h(a(document.body).queryByRole("button",{name:/ask proxy/i})).not.toBeInTheDocument()}},u={args:{placement:"near-top"}},i={args:{initialOpen:!0}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 420
      },
      description: {
        story: "The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."
      }
    }
  },
  play: async () => {
    await expect(await within(document.body).findByRole("button", {
      name: /ask proxy/i
    })).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Show selection action"
    }));
    const ask = await within(document.body).findByRole("button", {
      name: /ask proxy/i
    });
    ask.focus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByLabelText("Selection outcome")).toHaveTextContent(\`Ask about: \${args.text}\`);
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Show selection action"
    }));
    await within(document.body).findByRole("button", {
      name: /ask proxy/i
    });
    await userEvent.click(canvas.getByRole("button", {
      name: "Outside action"
    }));
    await expect(within(document.body).queryByRole("button", {
      name: /ask proxy/i
    })).not.toBeInTheDocument();
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    placement: "near-top"
  }
}`,...u.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true
  }
}`,...i.parameters?.docs?.source},description:{story:"Uses the actual rendered passage rectangle; selection and service transport remain host-owned.",...i.parameters?.docs?.description}}};const Y=["Playground","ChooseAction","OutsideDismissal","NearViewportTop","AnatomyOpen"];export{i as AnatomyOpen,m as ChooseAction,u as NearViewportTop,d as OutsideDismissal,p as Playground,Y as __namedExportsOrder,K as default};
