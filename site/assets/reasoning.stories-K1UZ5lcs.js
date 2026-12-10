import{r as l,j as o}from"./iframe-D52HIzNA.js";/* empty css                      */import{R as c,a as d,b as u}from"./reasoning-markdown-tdt7kpiZ.js";import{B as g}from"./button-4vvihD4_.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./ai-markdown-j_MENqmc.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./constants-_pE4wszD.js";import"./table-cell-sizing-quHNRlmD.js";import"./source-basic-BD07Coqv.js";import"./source-Bjg5h4rY.js";import"./numeric-defaults-CmUSL4q5.js";import"./hover-card-DlbqGagF.js";/* empty css                 */import"./overlay-anchored-Bs34pb1Z.js";import"./slot-C5X5g4bu.js";import"./useRender-BznO1try.js";import"./useRenderElement-3P22fAui.js";import"./TooltipProvider-XEd42Q9R.js";import"./ReactStore-CGFEybf3.js";import"./index-UBGslRZB.js";import"./index-C4sQyWl-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BNGTHD7g.js";import"./useIsoLayoutEffect-A2kRieax.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BC_cRVGU.js";import"./with-selector-C7sZOiS8.js";import"./FloatingRootStore-C6OqcoIE.js";import"./useOpenChangeComplete-k0Aat7aG.js";import"./useAnimationFrame-CZqsNbwH.js";import"./useOnMount-rNbKPzy4.js";import"./useTimeout-BpXq7kct.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DcFHpfdx.js";import"./store-DPSiH-yg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DF-bMjg5.js";import"./useBaseUiId-BK4dNp5-.js";import"./safePolygon-BQYilgtJ.js";import"./useFocus-D1DV0HPM.js";import"./usePopupHandleStore-lKBAt78W.js";import"./FloatingPortalLite-DWDg53cc.js";import"./usePositioner-ChNBaPSy.js";import"./DirectionContext-DslVTnxo.js";import"./as-child-button-CsrearLv.js";import"./overlay-events-BlWWV7jY.js";/* empty css                            */import"./PopoverPopup-Cre_jtzB.js";import"./useButton-SXOSi1lZ.js";import"./useTriggerFocusGuards-13AOvvkg.js";import"./useOpenInteractionType-mAH4Dv7C.js";import"./useValueChanged-BdHyllZK.js";import"./inertValue-B5_nbqQ5.js";import"./useTriggerSwitchTransition-LkCmisKy.js";import"./useAnchoredPopupScrollLock-CN_cBgHJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DLugN4tM.js";import"./PreviewCardPopup-BvpX80ln.js";import"./use-group-length--kbu4hGF.js";import"./store-u_QbX3n9.js";import"./index-BQtWxsvZ.js";import"./helpers-BuPOIdFZ.js";import"./format-D17hqlaK.js";import"./enums-DXBXS1i5.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CcOWYvL7.js";import"./createLucideIcon-5wMADCNS.js";import"./scale-DMvYCKqo.js";import"./flask-conical-5yGjgrP3.js";import"./square-pen-DX1S5RY3.js";import"./index-BMhGMCg9.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./Typography-D449g2Wp.js";import"./tooltip-gsx1-sDp.js";import"./code-block-RQMbF_Pr.js";import"./bundle-full-KU5bP7Fq.js";import"./index-ByhRK_9F.js";import"./index-2ma4wKeH.js";import"./popover-BHOGpUgZ.js";import"./useTranslation-DUZATo2i.js";import"./chevron-right-BzRhXmJS.js";import"./index-BGFpo9ns.js";import"./index-XBKl1unY.js";import"./collapsible-BK-vVs3U.js";import"./CollapsiblePanel-B7qw6bl4.js";import"./useCollapsiblePanel-Dh7zeXz3.js";import"./useControlled-DspEBZEO.js";import"./chevron-down-DmGc2whG.js";import"./aiAssistant.selectors-B2qdoYU9.js";import"./index-B8k91cqS.js";import"./Indicator-C8MW6z1q.js";import"./Button-RFZ5MTK8.js";import"./loader-circle-D7fMcG78.js";const{expect:m,userEvent:p,within:x}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,n]=l.useState(e.open);return l.useEffect(()=>n(e.open),[e.open]),o.jsxs("div",{className:"pf-story-contained-grid",children:[o.jsxs(c,{open:t,onOpenChange:n,isStreaming:e.isStreaming,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{markdown:e.markdown,children:e.content})]}),o.jsx("output",{"aria-label":"Disclosure state",children:t?"Expanded":"Collapsed"}),o.jsx(g,{variant:"outline",onClick:()=>n(e.open),children:"Reset example"})]})}const ue={title:"Components/ProxyAI/Reasoning Disclosure",id:"components-ai-conversation-reasoning-disclosure",component:h,tags:["autodocs"],args:{open:!1,markdown:!0,content:"**User-facing rationale:** compare sweetness and texture against the stated constraints.",isStreaming:!1},argTypes:{open:{control:"boolean"},markdown:{control:"boolean"},content:{control:"text"},isStreaming:{control:"boolean"}},parameters:{docs:{description:{component:"Reasoning uses open/onOpenChange for controlled disclosure, or internal state when open is omitted. isStreaming automatically opens/closes only the uncontrolled version. ReasoningTrigger supplies the toggle; ReasoningContent supports markdown, contentClassName and HTML props. The playground deliberately controls open, so its control updates live; it does not simulate model reasoning. Supply a user-facing explanation or progress summary. Content remains authored by the host, and stream lifecycle is not a backend connection."}}}},r={play:async({canvasElement:e})=>{const t=x(e),n=t.getByRole("button",{name:"Response explanation"});await p.click(n),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Expanded"),await p.keyboard("{Enter}"),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed")}},a={args:{open:!0}},i={args:{open:!0,markdown:!1,content:"A concise explanation supplied by the host."}},s={render:function(){const[t,n]=l.useState(!1);return o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(g,{onClick:()=>n(y=>!y),children:t?"Finish local stream":"Start local stream"}),o.jsxs(c,{isStreaming:t,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{children:"Local progress summary; no model request."})]}),o.jsx("output",{children:t?"Streaming":"Idle"})]})},play:async({canvasElement:e})=>{const t=x(e);await p.click(t.getByRole("button",{name:"Start local stream"})),await m(t.getByRole("button",{name:"Finish local stream"})).toBeVisible(),await p.click(t.getByRole("button",{name:"Finish local stream"})),await m(t.getByRole("button",{name:"Start local stream"})).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const ge=["Playground","Expanded","PlainText","UncontrolledStreaming"];export{a as Expanded,i as PlainText,r as Playground,s as UncontrolledStreaming,ge as __namedExportsOrder,ue as default};
