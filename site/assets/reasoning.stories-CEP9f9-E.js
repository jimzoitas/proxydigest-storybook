import{r as l,j as o}from"./iframe-D-7bNzFQ.js";/* empty css                      */import{R as c,a as d,b as u}from"./reasoning-markdown-Bvxu_SwW.js";import{B as g}from"./button-Cp9SKj3S.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./ai-markdown-H9G13iPp.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./constants-_pE4wszD.js";import"./table-cell-sizing-quHNRlmD.js";import"./source-basic-q93KogYR.js";import"./source-DyY9UclM.js";import"./numeric-defaults-BBH2NAi5.js";import"./hover-card-Df-S9aIp.js";/* empty css                 */import"./overlay-anchored-oHcua7hA.js";import"./slot-DzFPblhH.js";import"./useRender-84WCNqX4.js";import"./useRenderElement-DZvVul5M.js";import"./TooltipProvider-DLRnNgFH.js";import"./ReactStore-Bk2TYOsI.js";import"./index-Q_wDmxOh.js";import"./index-BTfDaife.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CEISLJPp.js";import"./useIsoLayoutEffect-B-YYriIZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DC3BF6aX.js";import"./with-selector-BiZI3JDW.js";import"./FloatingRootStore-CNGz27Ui.js";import"./useOpenChangeComplete-B-hid6yJ.js";import"./useAnimationFrame-i1sXnJGl.js";import"./useOnMount-CX_fv4g4.js";import"./useTimeout-AFqO6kWS.js";import"./useTransitionStatus-DQ4zB358.js";import"./store-hl5H9Bky.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C1TJ-IiA.js";import"./useBaseUiId-wX45ayG6.js";import"./safePolygon-Dlgv2jT5.js";import"./useFocus-Bz8EPw-T.js";import"./usePopupHandleStore-eGZD_b0j.js";import"./FloatingPortalLite-B2JLTiCe.js";import"./usePositioner-BWW0UJjz.js";import"./DirectionContext-DFGte4C7.js";import"./as-child-button-CgM-QRVZ.js";import"./overlay-events-DCTMJg9w.js";/* empty css                            */import"./PopoverPopup-PTZWcY2T.js";import"./useButton-CynFp1VN.js";import"./useTriggerFocusGuards-MsqbTLne.js";import"./useOpenInteractionType-CvXfC-z3.js";import"./useValueChanged-Du7fnKRv.js";import"./inertValue-B00rISMg.js";import"./useTriggerSwitchTransition-CfX6FYg5.js";import"./useAnchoredPopupScrollLock-B9fcsi8O.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-P6XQA03i.js";import"./PreviewCardPopup-DNmMdJjz.js";import"./use-group-length-BLrlSJls.js";import"./store-Ba8bIKR-.js";import"./index-BQtWxsvZ.js";import"./helpers-BtDJzBOO.js";import"./format-D69T2INk.js";import"./enums-CZ3zum6I.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-pOmZnEcg.js";import"./createLucideIcon-DlZ9xp8i.js";import"./scale-DlNmDjVW.js";import"./flask-conical-C5swQA3a.js";import"./square-pen-DsqnKtcb.js";import"./index-D4OVovDq.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./Typography-BRIuvpd0.js";import"./tooltip-CHMNnLOy.js";import"./code-block-BmdjhhNo.js";import"./bundle-full-KU5bP7Fq.js";import"./index-ByhRK_9F.js";import"./index-2ma4wKeH.js";import"./popover-DQ0tLNAE.js";import"./useTranslation-D2RWrjjX.js";import"./chevron-right-D_jtB1_J.js";import"./index-3SLS3Q-q.js";import"./index-BRXTRqBp.js";import"./collapsible-aeuZAxtL.js";import"./CollapsiblePanel-Cn8C8Dl_.js";import"./useCollapsiblePanel-dSA9azVC.js";import"./useControlled-Ch_Vi2IA.js";import"./chevron-down-D9742F15.js";import"./aiAssistant.selectors-CFPOhm4O.js";import"./index-B8k91cqS.js";import"./Indicator-BocAtJXF.js";import"./Button-riEBxgSm.js";import"./loader-circle-DEQQn7Lk.js";const{expect:m,userEvent:p,within:x}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,n]=l.useState(e.open);return l.useEffect(()=>n(e.open),[e.open]),o.jsxs("div",{className:"pf-story-contained-grid",children:[o.jsxs(c,{open:t,onOpenChange:n,isStreaming:e.isStreaming,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{markdown:e.markdown,children:e.content})]}),o.jsx("output",{"aria-label":"Disclosure state",children:t?"Expanded":"Collapsed"}),o.jsx(g,{variant:"outline",onClick:()=>n(e.open),children:"Reset example"})]})}const de={title:"Components/ProxyAI/Reasoning Disclosure",id:"components-ai-conversation-reasoning-disclosure",component:h,tags:["autodocs"],args:{open:!1,markdown:!0,content:"**User-facing rationale:** compare sweetness and texture against the stated constraints.",isStreaming:!1},argTypes:{open:{control:"boolean"},markdown:{control:"boolean"},content:{control:"text"},isStreaming:{control:"boolean"}},parameters:{docs:{description:{component:"Reasoning uses open/onOpenChange for controlled disclosure, or internal state when open is omitted. isStreaming automatically opens/closes only the uncontrolled version. ReasoningTrigger supplies the toggle; ReasoningContent supports markdown, contentClassName and HTML props. The playground deliberately controls open, so its control updates live; it does not simulate model reasoning. Supply a user-facing explanation or progress summary. Content remains authored by the host, and stream lifecycle is not a backend connection."}}}},r={play:async({canvasElement:e})=>{const t=x(e),n=t.getByRole("button",{name:"Response explanation"});await p.click(n),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Expanded"),await p.keyboard("{Enter}"),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed")}},a={args:{open:!0}},i={args:{open:!0,markdown:!1,content:"A concise explanation supplied by the host."}},s={render:function(){const[t,n]=l.useState(!1);return o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(g,{onClick:()=>n(y=>!y),children:t?"Finish local stream":"Start local stream"}),o.jsxs(c,{isStreaming:t,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{children:"Local progress summary; no model request."})]}),o.jsx("output",{children:t?"Streaming":"Idle"})]})},play:async({canvasElement:e})=>{const t=x(e);await p.click(t.getByRole("button",{name:"Start local stream"})),await m(t.getByRole("button",{name:"Finish local stream"})).toBeVisible(),await p.click(t.getByRole("button",{name:"Finish local stream"})),await m(t.getByRole("button",{name:"Start local stream"})).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const ue=["Playground","Expanded","PlainText","UncontrolledStreaming"];export{a as Expanded,i as PlainText,r as Playground,s as UncontrolledStreaming,ue as __namedExportsOrder,de as default};
