import{r as l,j as o}from"./iframe-DNGbE1LD.js";/* empty css                      */import{R as c,a as d,b as u}from"./reasoning-markdown-DyUAFWUH.js";import{B as g}from"./button-DyQ1WScQ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./ai-markdown-Cd9Qfqaf.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./constants-_pE4wszD.js";import"./table-cell-sizing-quHNRlmD.js";import"./source-basic-DTQaHq4v.js";import"./source-PhaGj4Hg.js";import"./numeric-defaults-C4vUe1JI.js";import"./hover-card-kBoq0ns1.js";/* empty css                 */import"./overlay-anchored-CrZ7G3cu.js";import"./slot-BnEy1-2Q.js";import"./useRender-s5bscHHD.js";import"./useRenderElement-BU5eSnX0.js";import"./TooltipProvider-BPc0bhb2.js";import"./ReactStore-D6HwXnDo.js";import"./index-B22kCPBp.js";import"./index-DPFjA0pr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-TrAE7qLO.js";import"./useIsoLayoutEffect-BKkh4FrF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D07FUeZw.js";import"./with-selector-BoAQouZ1.js";import"./FloatingRootStore-C3hxUQw-.js";import"./useOpenChangeComplete-Cp1Bf1og.js";import"./useAnimationFrame-phmEvV0_.js";import"./useOnMount-COy-Y2DG.js";import"./useTimeout-g5d6-SBu.js";import"./useTransitionStatus-CtQ-HSPu.js";import"./store-DA_P7tTn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CjDRhE-R.js";import"./useBaseUiId-C4ffB2c5.js";import"./safePolygon-Bu-vTm4Z.js";import"./useFocus-CzswGqjN.js";import"./usePopupHandleStore-DiMQnzMs.js";import"./FloatingPortalLite-CO2HQfSb.js";import"./usePositioner-CV3pICWF.js";import"./DirectionContext-uT4LEA0a.js";import"./as-child-button-BnzVM2ch.js";import"./overlay-events-CHNE-1Qt.js";/* empty css                            */import"./PopoverPopup-CQFJmjuL.js";import"./useButton-DRxfknKv.js";import"./useTriggerFocusGuards-DrhNAPRK.js";import"./useOpenInteractionType-Sutm94Zu.js";import"./useValueChanged-Dd8WnPO7.js";import"./inertValue-D5oyfrrI.js";import"./useTriggerSwitchTransition-BXtNQRQr.js";import"./useAnchoredPopupScrollLock-D7sC2kZk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-N28Ly9GM.js";import"./PreviewCardPopup-CpQJUzmd.js";import"./use-group-length-OHNp3Ow_.js";import"./store-BR2jn-Y0.js";import"./index-BQtWxsvZ.js";import"./helpers-BHeLqdNy.js";import"./format-D69T2INk.js";import"./enums-_5Ft2hXb.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-oy7Ol5Sb.js";import"./createLucideIcon-CG0royjr.js";import"./scale-CJMG1BkD.js";import"./flask-conical-WnZfplda.js";import"./square-pen-DcirOzPL.js";import"./index-BUiFx_x_.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./Typography-SjhDWDhP.js";import"./tooltip-DGZla_UZ.js";import"./code-block-CMYZb_tP.js";import"./bundle-full-KU5bP7Fq.js";import"./index-ByhRK_9F.js";import"./index-2ma4wKeH.js";import"./popover-BRATDf2j.js";import"./useTranslation-B7OMbHwO.js";import"./chevron-right-BPpbBU3m.js";import"./index-DGne7Tib.js";import"./index-D5HdsSU4.js";import"./collapsible-D9UWi3pw.js";import"./CollapsiblePanel-d2roWdO2.js";import"./useCollapsiblePanel-BZ4SmGFM.js";import"./useControlled-BSkPUjc4.js";import"./chevron-down-DH2YOu58.js";import"./aiAssistant.selectors-DuNRFYtB.js";import"./index-B8k91cqS.js";import"./Indicator-B2muRS-7.js";import"./Button-jqU5aoF3.js";import"./loader-circle-DYegykAa.js";const{expect:m,userEvent:p,within:x}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,n]=l.useState(e.open);return l.useEffect(()=>n(e.open),[e.open]),o.jsxs("div",{className:"pf-story-contained-grid",children:[o.jsxs(c,{open:t,onOpenChange:n,isStreaming:e.isStreaming,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{markdown:e.markdown,children:e.content})]}),o.jsx("output",{"aria-label":"Disclosure state",children:t?"Expanded":"Collapsed"}),o.jsx(g,{variant:"outline",onClick:()=>n(e.open),children:"Reset example"})]})}const de={title:"Components/ProxyAI/Reasoning Disclosure",id:"components-ai-conversation-reasoning-disclosure",component:h,tags:["autodocs"],args:{open:!1,markdown:!0,content:"**User-facing rationale:** compare sweetness and texture against the stated constraints.",isStreaming:!1},argTypes:{open:{control:"boolean"},markdown:{control:"boolean"},content:{control:"text"},isStreaming:{control:"boolean"}},parameters:{docs:{description:{component:"Reasoning uses open/onOpenChange for controlled disclosure, or internal state when open is omitted. isStreaming automatically opens/closes only the uncontrolled version. ReasoningTrigger supplies the toggle; ReasoningContent supports markdown, contentClassName and HTML props. The playground deliberately controls open, so its control updates live; it does not simulate model reasoning. Supply a user-facing explanation or progress summary. Content remains authored by the host, and stream lifecycle is not a backend connection."}}}},r={play:async({canvasElement:e})=>{const t=x(e),n=t.getByRole("button",{name:"Response explanation"});await p.click(n),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Expanded"),await p.keyboard("{Enter}"),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed")}},a={args:{open:!0}},i={args:{open:!0,markdown:!1,content:"A concise explanation supplied by the host."}},s={render:function(){const[t,n]=l.useState(!1);return o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(g,{onClick:()=>n(y=>!y),children:t?"Finish local stream":"Start local stream"}),o.jsxs(c,{isStreaming:t,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{children:"Local progress summary; no model request."})]}),o.jsx("output",{children:t?"Streaming":"Idle"})]})},play:async({canvasElement:e})=>{const t=x(e);await p.click(t.getByRole("button",{name:"Start local stream"})),await m(t.getByRole("button",{name:"Finish local stream"})).toBeVisible(),await p.click(t.getByRole("button",{name:"Finish local stream"})),await m(t.getByRole("button",{name:"Start local stream"})).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
