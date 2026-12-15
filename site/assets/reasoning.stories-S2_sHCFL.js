import{r as l,j as o}from"./iframe-DQpqE2pS.js";/* empty css                      */import{R as c,a as d,b as u}from"./reasoning-markdown-Cp7Jd1wP.js";import{B as g}from"./button-MWEJ2_tz.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./ai-markdown-pfP9QNUB.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./constants-_pE4wszD.js";import"./table-cell-sizing-quHNRlmD.js";import"./source-basic-CngBbS5u.js";import"./source-CPL8K2I2.js";import"./numeric-defaults-C8oNDY07.js";import"./hover-card-CfFFZuH3.js";/* empty css                 */import"./overlay-anchored-hlXBv8EH.js";import"./slot-Ce4_MghQ.js";import"./useRender-DrB68xjM.js";import"./useRenderElement-HJJlASpx.js";import"./TooltipProvider-zBB1wf29.js";import"./ReactStore-eQDRcgU1.js";import"./index-274SXzC4.js";import"./index-BuxRfbHs.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BgEWQaqm.js";import"./useIsoLayoutEffect-D-e6sDfw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CnKBI8rt.js";import"./with-selector-B4oTYoCS.js";import"./FloatingRootStore-D3P0DKFN.js";import"./useOpenChangeComplete-Dm6076-A.js";import"./useAnimationFrame-93VAhs9T.js";import"./useOnMount-C1dheb-X.js";import"./useTimeout-Ds-KvK0t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-8RXFzGdB.js";import"./store-CZWxX8Zw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ByjLnbNl.js";import"./useBaseUiId-ClTkTujT.js";import"./safePolygon-BJse-13c.js";import"./useFocus-B-8iweQT.js";import"./usePopupHandleStore-D6OJ0KW8.js";import"./FloatingPortalLite-Dgczfe68.js";import"./usePositioner-C-cMwdD_.js";import"./DirectionContext-BZi2DdLR.js";import"./as-child-button-DByE8aJm.js";import"./overlay-events-BO0t6IPQ.js";/* empty css                            */import"./PopoverPopup-CYy9b8Ro.js";import"./useButton-Cp-qhn6C.js";import"./useTriggerFocusGuards-BCrsQgrd.js";import"./useOpenInteractionType-D45EnSKN.js";import"./useValueChanged-CMmeT5W5.js";import"./inertValue-CrfpI9rZ.js";import"./useTriggerSwitchTransition-BFgKihV9.js";import"./useAnchoredPopupScrollLock-CcTuHaQj.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dj0ViijW.js";import"./PreviewCardPopup-DQpugWIX.js";import"./use-group-length-DbdomeFm.js";import"./store-CiAysbBJ.js";import"./index-BQtWxsvZ.js";import"./helpers-0jGClkpR.js";import"./format-D69T2INk.js";import"./enums-DNvrDhQt.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CXvsb35k.js";import"./createLucideIcon-DDxnNHRJ.js";import"./scale-VVdsrDmY.js";import"./flask-conical-DuKJK1Mb.js";import"./square-pen-D8ahFAxJ.js";import"./index-D5yYc7L7.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./Typography-D3EGhPOX.js";import"./tooltip-CFX42P4T.js";import"./code-block-B27wHKbH.js";import"./bundle-full-KU5bP7Fq.js";import"./index-ByhRK_9F.js";import"./index-2ma4wKeH.js";import"./popover-DLSkL9b5.js";import"./useTranslation-CWCZ0ZyR.js";import"./chevron-right-Blr2lZJM.js";import"./index-B7fBfWLn.js";import"./index-CcoUWG0c.js";import"./collapsible-D3t8yrfN.js";import"./CollapsiblePanel-HeU045ar.js";import"./useCollapsiblePanel-C1pcmj2H.js";import"./useControlled-D8VzRSH-.js";import"./chevron-down-CJfnYMh1.js";import"./aiAssistant.selectors-BOtgIExf.js";import"./index-B8k91cqS.js";import"./Indicator-BJvUTjik.js";import"./Button-C0cnLiXy.js";import"./loader-circle-CBVNzx4Y.js";const{expect:m,userEvent:p,within:x}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,n]=l.useState(e.open);return l.useEffect(()=>n(e.open),[e.open]),o.jsxs("div",{className:"pf-story-contained-grid",children:[o.jsxs(c,{open:t,onOpenChange:n,isStreaming:e.isStreaming,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{markdown:e.markdown,children:e.content})]}),o.jsx("output",{"aria-label":"Disclosure state",children:t?"Expanded":"Collapsed"}),o.jsx(g,{variant:"outline",onClick:()=>n(e.open),children:"Reset example"})]})}const ue={title:"Components/ProxyAI/Reasoning Disclosure",id:"components-ai-conversation-reasoning-disclosure",component:h,tags:["autodocs"],args:{open:!1,markdown:!0,content:"**User-facing rationale:** compare sweetness and texture against the stated constraints.",isStreaming:!1},argTypes:{open:{control:"boolean"},markdown:{control:"boolean"},content:{control:"text"},isStreaming:{control:"boolean"}},parameters:{docs:{description:{component:"Reasoning uses open/onOpenChange for controlled disclosure, or internal state when open is omitted. isStreaming automatically opens/closes only the uncontrolled version. ReasoningTrigger supplies the toggle; ReasoningContent supports markdown, contentClassName and HTML props. The playground deliberately controls open, so its control updates live; it does not simulate model reasoning. Supply a user-facing explanation or progress summary. Content remains authored by the host, and stream lifecycle is not a backend connection."}}}},r={play:async({canvasElement:e})=>{const t=x(e),n=t.getByRole("button",{name:"Response explanation"});await p.click(n),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Expanded"),await p.keyboard("{Enter}"),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed")}},a={args:{open:!0}},i={args:{open:!0,markdown:!1,content:"A concise explanation supplied by the host."}},s={render:function(){const[t,n]=l.useState(!1);return o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(g,{onClick:()=>n(y=>!y),children:t?"Finish local stream":"Start local stream"}),o.jsxs(c,{isStreaming:t,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{children:"Local progress summary; no model request."})]}),o.jsx("output",{children:t?"Streaming":"Idle"})]})},play:async({canvasElement:e})=>{const t=x(e);await p.click(t.getByRole("button",{name:"Start local stream"})),await m(t.getByRole("button",{name:"Finish local stream"})).toBeVisible(),await p.click(t.getByRole("button",{name:"Finish local stream"})),await m(t.getByRole("button",{name:"Start local stream"})).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
