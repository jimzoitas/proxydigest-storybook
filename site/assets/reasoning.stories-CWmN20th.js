import{r as l,j as o}from"./iframe-CQoO2a-g.js";/* empty css                      */import{R as c,a as d,b as u}from"./reasoning-markdown-D3dcoy6q.js";import{B as g}from"./button-DTyV9FIE.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./ai-markdown-BqLWpYA5.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./constants-_pE4wszD.js";import"./table-cell-sizing-quHNRlmD.js";import"./source-basic-Cama8qAg.js";import"./source-GvsUxxsh.js";import"./numeric-defaults-DiayYBSE.js";import"./hover-card-CN95Q75e.js";/* empty css                 */import"./overlay-anchored-y-tmuEQv.js";import"./slot-Bkpn3x2D.js";import"./useRender-CxpDQHYI.js";import"./useRenderElement-CsoAtTM_.js";import"./TooltipProvider-CZrPNQDe.js";import"./ReactStore-B-0vsCiw.js";import"./index-BFN_uSen.js";import"./index-BCh4S4-4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DHxvwJBG.js";import"./useIsoLayoutEffect-BWcCxQ9H.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BDghPeGi.js";import"./with-selector-dcoJQr9B.js";import"./FloatingRootStore-CTo87VKQ.js";import"./useOpenChangeComplete-5x4t5_eK.js";import"./useAnimationFrame-CCTOiuwZ.js";import"./useOnMount-DQd8bO6r.js";import"./useTimeout-ie30KUPW.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DJSB_R6Z.js";import"./store-BdXfig9w.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CBER0slt.js";import"./useBaseUiId-C5njh3gc.js";import"./safePolygon-BSnABsF5.js";import"./useFocus-CpRMOhNn.js";import"./usePopupHandleStore-DQThhq9O.js";import"./FloatingPortalLite-oYTusYSw.js";import"./usePositioner-Bb9yk3zz.js";import"./DirectionContext-DADp9tUa.js";import"./as-child-button-Ly7DiDZR.js";import"./overlay-events-CVxI4tjV.js";/* empty css                            */import"./PopoverPopup-xmiqPI0W.js";import"./useButton-CZw1uYus.js";import"./useTriggerFocusGuards-BNOzFU0K.js";import"./useOpenInteractionType-D9y5zYIx.js";import"./useValueChanged-B_REIAcB.js";import"./inertValue-BLVThwlz.js";import"./useTriggerSwitchTransition-BAJxMmEU.js";import"./useAnchoredPopupScrollLock-Bkor0Fgh.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bqf1cUkG.js";import"./PreviewCardPopup-NiRP4cJ8.js";import"./use-group-length-CLX2P33z.js";import"./store-ClioeCdw.js";import"./index-BQtWxsvZ.js";import"./helpers-CFRbLg75.js";import"./format-D17hqlaK.js";import"./enums-CZ3jly28.js";import"./schemas-CZ5Z7o0w.js";import"./scale-CDojZRFU.js";import"./createLucideIcon-CgBoUIgm.js";import"./flask-conical-CYp7V8al.js";import"./square-pen-CGoNCA5J.js";import"./index-_bKPuy9K.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./Typography-CoeTFuRo.js";import"./tooltip-CCEvrbt5.js";import"./code-block-C2FBccsn.js";import"./bundle-full-KU5bP7Fq.js";import"./index-ByhRK_9F.js";import"./index-2ma4wKeH.js";import"./popover-B56yPs1t.js";import"./useTranslation-B3VEYkDv.js";import"./chevron-right-DmbZJl1M.js";import"./index-DL-re37N.js";import"./index-CUt0A1kn.js";import"./collapsible-DsM1T8DX.js";import"./CollapsiblePanel-Bccq2LGh.js";import"./useCollapsiblePanel-D-IFZr2-.js";import"./useControlled-BIYuYHYa.js";import"./chevron-down-CtRBXsEz.js";import"./aiAssistant.selectors-CVen-0uG.js";import"./index-B8k91cqS.js";import"./Indicator-DMp0twI5.js";import"./Button-C7w7oeyi.js";import"./loader-circle-Dj68NZt_.js";const{expect:m,userEvent:p,within:x}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,n]=l.useState(e.open);return l.useEffect(()=>n(e.open),[e.open]),o.jsxs("div",{className:"pf-story-contained-grid",children:[o.jsxs(c,{open:t,onOpenChange:n,isStreaming:e.isStreaming,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{markdown:e.markdown,children:e.content})]}),o.jsx("output",{"aria-label":"Disclosure state",children:t?"Expanded":"Collapsed"}),o.jsx(g,{variant:"outline",onClick:()=>n(e.open),children:"Reset example"})]})}const ce={title:"Components/ProxyAI/Reasoning Disclosure",id:"components-ai-conversation-reasoning-disclosure",component:h,tags:["autodocs"],args:{open:!1,markdown:!0,content:"**User-facing rationale:** compare sweetness and texture against the stated constraints.",isStreaming:!1},argTypes:{open:{control:"boolean"},markdown:{control:"boolean"},content:{control:"text"},isStreaming:{control:"boolean"}},parameters:{docs:{description:{component:"Reasoning uses open/onOpenChange for controlled disclosure, or internal state when open is omitted. isStreaming automatically opens/closes only the uncontrolled version. ReasoningTrigger supplies the toggle; ReasoningContent supports markdown, contentClassName and HTML props. The playground deliberately controls open, so its control updates live; it does not simulate model reasoning. Supply a user-facing explanation or progress summary. Content remains authored by the host, and stream lifecycle is not a backend connection."}}}},r={play:async({canvasElement:e})=>{const t=x(e),n=t.getByRole("button",{name:"Response explanation"});await p.click(n),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Expanded"),await p.keyboard("{Enter}"),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed")}},a={args:{open:!0}},i={args:{open:!0,markdown:!1,content:"A concise explanation supplied by the host."}},s={render:function(){const[t,n]=l.useState(!1);return o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(g,{onClick:()=>n(y=>!y),children:t?"Finish local stream":"Start local stream"}),o.jsxs(c,{isStreaming:t,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{children:"Local progress summary; no model request."})]}),o.jsx("output",{children:t?"Streaming":"Idle"})]})},play:async({canvasElement:e})=>{const t=x(e);await p.click(t.getByRole("button",{name:"Start local stream"})),await m(t.getByRole("button",{name:"Finish local stream"})).toBeVisible(),await p.click(t.getByRole("button",{name:"Finish local stream"})),await m(t.getByRole("button",{name:"Start local stream"})).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const trigger = c.getByRole("button", {
      name: "Response explanation"
    });
    await userEvent.click(trigger);
    await expect(c.getByLabelText("Disclosure state")).toHaveTextContent("Expanded");
    await userEvent.keyboard("{Enter}");
    await expect(c.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed");
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    markdown: false,
    content: "A concise explanation supplied by the host."
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: function Streaming() {
    const [streaming, setStreaming] = useState(false);
    return <div className="pf-story-grid">
        <Button onClick={() => setStreaming(value => !value)}>
          {streaming ? "Finish local stream" : "Start local stream"}
        </Button>
        <Reasoning isStreaming={streaming}>
          <ReasoningTrigger>Response explanation</ReasoningTrigger>
          <ReasoningContent>
            Local progress summary; no model request.
          </ReasoningContent>
        </Reasoning>
        <output>{streaming ? "Streaming" : "Idle"}</output>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Start local stream"
    }));
    await expect(c.getByRole("button", {
      name: "Finish local stream"
    })).toBeVisible();
    await userEvent.click(c.getByRole("button", {
      name: "Finish local stream"
    }));
    await expect(c.getByRole("button", {
      name: "Start local stream"
    })).toBeVisible();
  }
}`,...s.parameters?.docs?.source}}};const de=["Playground","Expanded","PlainText","UncontrolledStreaming"];export{a as Expanded,i as PlainText,r as Playground,s as UncontrolledStreaming,de as __namedExportsOrder,ce as default};
